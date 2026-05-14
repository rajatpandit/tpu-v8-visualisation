// Color mapping for links
const colors = {
    ici: '#00ff00',      // Bright Green
    copper: '#ffaa00',   // Bright Orange
    ocs: '#bf00ff',      // Electric Purple
    host_link: '#888888' // Gray
};

// UI Elements
const scopeRadios = document.querySelectorAll('input[name="scope"]');
const groupsScale = document.getElementById('groups-scale');
const groupsLabel = document.getElementById('groups-label');
const groupsScaleGroup = document.getElementById('groups-scale-group');
const showIci = document.getElementById('show-ici');
const showCopper = document.getElementById('show-copper');
const showOcs = document.getElementById('show-ocs');
const showHostLinks = document.getElementById('show-host-links');
const showLabels = document.getElementById('show-labels');
const showTray = document.getElementById('show-tray');
const zoomScale = document.getElementById('zoom-scale');
const zoomLabel = document.getElementById('zoom-label');

// New UI Elements from specs.md
const ocsLinksPerBoard = document.getElementById('ocs-links-per-board');
const ocsLinksLabel = document.getElementById('ocs-links-label');
const simulateFaults = document.getElementById('simulate-faults');
const simulatePathBtn = document.getElementById('init-path');
const pathControls = document.getElementById('path-controls');
const prevHopBtn = document.getElementById('prev-hop');
const nextHopBtn = document.getElementById('next-hop');
const pathInfo = document.getElementById('path-info');

// State - DEFAULT TO GROUP SCOPE
let currentScope = 'group';
let activeGroups = 2;

function updateUI() {
     if (currentScope === 'pod') {
         groupsScaleGroup.style.display = 'block';
         document.getElementById('fault-tolerance-control').style.display = 'block';
     } else {
         groupsScaleGroup.style.display = 'none';
         document.getElementById('fault-tolerance-control').style.display = 'none';
     }
     
     if (showOcs.checked && (currentScope === 'pod' || currentScope === 'group')) {
         document.getElementById('ocs-links-control').style.display = 'block';
     } else {
         document.getElementById('ocs-links-control').style.display = 'none';
     }
}

// Helper to create text sprites for labels - Updated for Sci-Fi look
function createLabelSprite(text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;
    
    ctx.font = 'bold 20px "Orbitron", sans-serif';
    ctx.fillStyle = '#ff7300'; // Orange
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Add shadow for glow effect
    ctx.shadowColor = '#ff7300';
    ctx.shadowBlur = 5;
    
    ctx.fillText(text, 128, 32);
    
    const texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(40, 10, 1);
    return sprite;
}

function generateData() {
    const nodes = [];
    const links = [];
    
    const ocsNodeId = 'OCS_CENTRAL';
    
    // 1. BB SCOPE: Single Tray
    if (currentScope === 'bb') {
        nodes.push({ id: 'G0_B0', type: 'board_assembly', name: 'Building Block Tray' });
        return { nodes, links };
    }
    
    // 2. GROUP and POD SCOPES
    let numGroups = 1;
    let numBoards = 8;

    if (currentScope === 'group') {
        numGroups = 1;
    } else if (currentScope === 'pod') {
        numGroups = activeGroups;
    }

    nodes.push({ id: ocsNodeId, type: 'ocs', name: 'OCS Switch' });

    const simulateFaultsChecked = simulateFaults.checked && currentScope === 'pod';
    const ocsLinksLimit = parseInt(ocsLinksPerBoard.value);

    for (let g = 0; g < numGroups; g++) {
        for (let b = 0; b < numBoards; b++) {
            const isFailedBoard = simulateFaultsChecked && g < 32 && b === 0;
            
            nodes.push({ 
                id: `G${g}_B${b}`, 
                type: 'board_assembly', 
                name: `Tray ${b} (Group ${g})`,
                inactive: isFailedBoard
            });
            
            // Intra-Group Copper Mesh
            for (let b1 = 0; b1 < numBoards; b1++) {
                for (let b2 = b1 + 1; b2 < numBoards; b2++) {
                    links.push({ source: `G${g}_B${b1}`, target: `G${g}_B${b2}`, color: colors.copper, type: 'copper' });
                }
            }
            
            // Inter-Group Optical OCS Links
            if (!isFailedBoard) {
                for (let c = 0; c < ocsLinksLimit; c++) {
                    links.push({ 
                        source: `G${g}_B${b}`, 
                        target: ocsNodeId, 
                        color: colors.ocs, 
                        type: 'ocs',
                        curve: 0.1 + (c * 0.08)
                    });
                }
            }
        }
    }

    return { nodes, links };
}

// Setup Three.js Scene manually
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05000a); // Sci-Fi Dark (Purple tint)

// Add fog for depth
scene.fog = new THREE.FogExp2(0x05000a, 0.0008);

const ambientLight = new THREE.AmbientLight(0x444444);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xff7300, 0.8); // Orange light
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xbf00ff, 0.5, 1000); // Purple point light
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 3000);
camera.position.z = 550;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('3d-graph').appendChild(renderer.domElement);

// Add a glowing grid
const gridHelper = new THREE.GridHelper(2000, 50, 0xff7300, 0x001122);
gridHelper.position.y = -300;
gridHelper.material.opacity = 0.2;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// Add Starfield / Data field
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 2000;
const starPositions = new Float32Array(starsCount * 3);

for(let i = 0; i< starsCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 2000;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starsMaterial = new THREE.PointsMaterial({
    color: 0xff7300, // Orange particles
    size: 2,
    transparent: true,
    opacity: 0.5
});
const starField = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starField);

// Interaction handlers
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };

renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('touchstart', (e) => {
    isDragging = true;
    const touch = e.touches[0];
    previousMousePosition = { x: touch.clientX, y: touch.clientY };
});

renderer.domElement.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    handleRotation(e.clientX, e.clientY);
});

renderer.domElement.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    handleRotation(touch.clientX, touch.clientY);
    e.preventDefault();
}, { passive: false });

function handleRotation(clientX, clientY) {
    const deltaMove = {
        x: clientX - previousMousePosition.x,
        y: clientY - previousMousePosition.y
    };
    
    const rotationSpeed = 0.005;
    const radius = camera.position.length();
    
    let phi = Math.acos(camera.position.y / radius);
    let theta = Math.atan2(camera.position.x, camera.position.z);
    
    theta -= deltaMove.x * rotationSpeed;
    phi -= deltaMove.y * rotationSpeed;
    
    phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi));
    
    camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
    camera.position.y = radius * Math.cos(phi);
    camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
    
    camera.lookAt(scene.position);
    
    previousMousePosition = { x: clientX, y: clientY };
}

window.addEventListener('mouseup', () => {
    isDragging = false;
});

window.addEventListener('touchend', () => {
    isDragging = false;
});

renderer.domElement.addEventListener('wheel', (e) => {
    const zoomSpeed = 0.2;
    const radius = camera.position.length();
    let newRadius = radius + e.deltaY * zoomSpeed;
    newRadius = Math.max(100, Math.min(2500, newRadius));
    camera.position.setLength(newRadius);
    e.preventDefault();
}, { passive: false });

// Create the graph instance
const MyGraph = new ThreeForceGraph()
    .graphData(generateData())
    .nodeThreeObject(node => {
        const group = new THREE.Group();
        let nodeMesh;

        if (node.type === 'board_assembly') {
            const trayColor = node.inactive ? 0x111111 : 0x001122;
            const tpuColor = node.inactive ? 0x333333 : 0x00f5ff; // Keep blue for TPU
            const hostColor = node.inactive ? 0x222222 : 0xff007f; // Keep red for Host

            if (showTray.checked) {
                const trayGeom = new THREE.BoxGeometry(80, 4, 80);
                const trayMat = new THREE.MeshStandardMaterial({ 
                    color: trayColor,
                    emissive: trayColor,
                    emissiveIntensity: 0.2
                });
                const trayMesh = new THREE.Mesh(trayGeom, trayMat);
                group.add(trayMesh);
            }
            
            const tpuGeom = new THREE.BoxGeometry(16, 4, 16);
            const tpuMat = new THREE.MeshStandardMaterial({ 
                color: tpuColor,
                emissive: tpuColor,
                emissiveIntensity: 0.5
            });
            
            const tpuPositions = [
                {x: -25, z: -25}, {x: 25, z: -25},
                {x: 25, z: 25}, {x: -25, z: 25}
            ];
            
            tpuPositions.forEach((pos, i) => {
                const tpuMesh = new THREE.Mesh(tpuGeom, tpuMat);
                tpuMesh.position.set(pos.x, 4, pos.z);
                group.add(tpuMesh);
                
                const label = createLabelSprite(`TPU ${i}`);
                label.position.set(pos.x, 12, pos.z);
                label.visible = showLabels.checked;
                label.name = 'node-label';
                group.add(label);
            });
            
            const hostGeom = new THREE.BoxGeometry(12, 12, 12);
            const hostMat = new THREE.MeshStandardMaterial({ 
                color: hostColor,
                emissive: hostColor,
                emissiveIntensity: 0.5
            });
            
            const hostPositions = [
                {x: 0, z: -20}, {x: 0, z: 20}
            ];
            
            hostPositions.forEach((pos, i) => {
                const hostMesh = new THREE.Mesh(hostGeom, hostMat);
                hostMesh.position.set(pos.x, 8, pos.z);
                group.add(hostMesh);
                
                const label = createLabelSprite(`Host ${i}`);
                label.position.set(pos.x, 18, pos.z);
                label.visible = showLabels.checked;
                label.name = 'node-label';
                group.add(label);
            });
            
            if (showIci.checked) {
                const material = new THREE.LineBasicMaterial({ color: 0x00ff00, linewidth: 3 });
                const points = [];
                points.push(new THREE.Vector3(-25, 4, -25));
                points.push(new THREE.Vector3(25, 4, -25));
                points.push(new THREE.Vector3(25, 4, 25));
                points.push(new THREE.Vector3(-25, 4, 25));
                points.push(new THREE.Vector3(-25, 4, -25));
                
                const geometry = new THREE.BufferGeometry().setFromPoints(points);
                const line = new THREE.Line(geometry, material);
                group.add(line);
            }

            if (showHostLinks.checked) {
                const material = new THREE.LineBasicMaterial({ color: 0x888888, linewidth: 2 });
                const p1 = []; p1.push(new THREE.Vector3(0, 4, -20)); p1.push(new THREE.Vector3(-25, 4, -25));
                const p2 = []; p2.push(new THREE.Vector3(0, 4, -20)); p2.push(new THREE.Vector3(25, 4, -25));
                const p3 = []; p3.push(new THREE.Vector3(0, 4, 20)); p3.push(new THREE.Vector3(25, 4, 25));
                const p4 = []; p4.push(new THREE.Vector3(0, 4, 20)); p4.push(new THREE.Vector3(-25, 4, 25));
                
                [p1, p2, p3, p4].forEach(pts => {
                    const geom = new THREE.BufferGeometry().setFromPoints(pts);
                    const line = new THREE.Line(geom, material);
                    group.add(line);
                });
            }
            
            return group;
        }

        if (node.type === 'ocs') {
            const geom = new THREE.BoxGeometry(24, 24, 24);
            const mat = new THREE.MeshStandardMaterial({ 
                color: 0xbf00ff,
                emissive: 0xbf00ff,
                emissiveIntensity: 0.5
            });
            nodeMesh = new THREE.Mesh(geom, mat);
            group.add(nodeMesh);
            
            const label = createLabelSprite(node.name || node.id);
            label.name = 'node-label';
            label.position.y = 20;
            label.visible = showLabels.checked;
            group.add(label);
            
            return group;
        }
        
        return null;
    })
    .linkColor(link => {
        if (link.type === 'ici' && !showIci.checked) return 'rgba(0,0,0,0)';
        if (link.type === 'copper' && !showCopper.checked) return 'rgba(0,0,0,0)';
        if (link.type === 'ocs' && !showOcs.checked) return 'rgba(0,0,0,0)';
        if (link.type === 'host_link' && !showHostLinks.checked) return 'rgba(0,0,0,0)';
        return link.color;
    })
    .linkWidth(2)
    .linkCurvature(link => {
        if (link.type === 'ocs' && link.curve) return link.curve;
        return 0.2;
    })
    .warmupTicks(100)
    .cooldownTicks(0);

scene.add(MyGraph);

// Apply physics forces
MyGraph.d3Force('link')
    .distance(link => {
        if (link.type === 'ici') return 30;
        if (link.type === 'copper') return 300;
        if (link.type === 'ocs') return 600;
        if (link.type === 'host_link') return 20;
        return 30;
    })
    .strength(link => {
        if (link.type === 'ici') return 1;
        if (link.type === 'copper') return 0.4;
        if (link.type === 'ocs') return 0.1;
        if (link.type === 'host_link') return 1;
        return 0.7;
    });
    
MyGraph.d3Force('charge').strength(-400);

// Animation loop
function animate() {
    TWEEN.update();
    MyGraph.tickFrame();
    
    MyGraph.traverse(obj => {
        if (obj.isMesh || (obj.isGroup && obj !== MyGraph)) {
            obj.rotation.set(0, 0, 0);
        }
    });
    
    // SLOW AUTO-ROTATION
    if (!isDragging) {
        const radius = camera.position.length();
        let phi = Math.acos(camera.position.y / radius);
        let theta = Math.atan2(camera.position.x, camera.position.z);
        
        theta += 0.001;
        
        camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
        camera.position.y = radius * Math.cos(phi);
        camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
        
        camera.lookAt(scene.position);
    }
    
    // Animate stars slowly
    starField.rotation.y += 0.0002;
    
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Update function
function updateGraph() {
    MyGraph.graphData(generateData());
}

// --- Path Simulation Logic (Step-by-Step) ---
let activePathParticle = null;
let currentPathData = {
    steps: [],
    index: 0,
    source: null,
    target: null
};

function createStepParticle() {
    if (activePathParticle) scene.remove(activePathParticle);

    // Smaller but extremely high intensity (Bloom-like)
    const geom = new THREE.SphereGeometry(4, 16, 16);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    activePathParticle = new THREE.Mesh(geom, mat);
    
    // Intense glow
    const pLight = new THREE.PointLight(0x00ffff, 10, 150);
    activePathParticle.add(pLight);
    
    // Add a lens flare-like ring
    const ringGeom = new THREE.RingGeometry(6, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    activePathParticle.add(ring);
    
    scene.add(activePathParticle);
}

function updatePathHUD() {
    const i = currentPathData.index;
    const steps = currentPathData.steps;
    if (i >= steps.length) return;

    const currentStep = steps[i];
    
    pathInfo.innerHTML = `
        <div style="font-size: 11px; color: #00ffff; font-weight: bold; border-bottom: 1px solid rgba(0,255,255,0.3); margin-bottom: 4px; font-family: 'Orbitron';">
            HOP [${i}/7]: ${currentStep.title}
        </div>
        <div style="color: #ff7300; font-size: 9px; font-family: sans-serif; line-height: 1.2;">
            ${currentStep.desc}
        </div>
    `;

    // Move particle to step position
    if (activePathParticle) {
        new TWEEN.Tween(activePathParticle.position)
            .to({ x: currentStep.pos.x, y: currentStep.pos.y, z: currentStep.pos.z }, 600)
            .easing(TWEEN.Easing.Quadratic.Out)
            .start();
            
        // Rotate ring to face camera roughly
        activePathParticle.children[1].lookAt(camera.position);
    }
}

function initializeTrace() {
    if (currentScope === 'bb') {
        pathInfo.innerText = "SWITCH TO GROUP/POD SCOPE FOR NET TRACE";
        return;
    }

    const data = MyGraph.graphData();
    const boards = data.nodes.filter(n => n.type === 'board_assembly' && !n.inactive);
    if (boards.length < 2) return;

    // Pick source and destination from actual active board positions
    const src = boards[Math.floor(Math.random() * boards.length)];
    let dest = boards[Math.floor(Math.random() * boards.length)];
    while (dest === src) dest = boards[Math.floor(Math.random() * boards.length)];

    const ocsNode = data.nodes.find(n => n.id === 'OCS_CENTRAL');
    
    // Construct 8 physical points (0 to 7 hops) using exact 3D coordinates from the physics engine
    const steps = [];
    
    // Exact positions retrieved from the graph's node objects (x, y, z)
    const pSrc = { x: src.x, y: src.y, z: src.z };
    const pDest = { x: dest.x, y: dest.y, z: dest.z };
    const pOcs = { x: ocsNode.x, y: ocsNode.y, z: ocsNode.z };

    // Step 0: Origin (Exactly on source node)
    steps.push({ title: "ORIGIN", desc: `Token generated at ${src.id}`, pos: pSrc });
    
    // Step 1: ICI Ring (Interpolated towards egress)
    steps.push({ title: "ICI_RING", desc: "Local peer synchronization on tray hardware.", pos: lerp(pSrc, pOcs, 0.15) });
    
    // Step 2: TRAY_EXIT
    steps.push({ title: "TRAY_EXIT", desc: "Routing to external I/O port for group egress.", pos: lerp(pSrc, pOcs, 0.35) });
    
    // Step 3: COPPER_MESH
    steps.push({ title: "COPPER_MESH", desc: "Traversing intra-group low-latency fabric.", pos: lerp(pSrc, pOcs, 0.7) });
    
    // Step 4: OCS_INGRESS (Exactly on OCS node)
    steps.push({ title: "OCS_INGRESS", desc: "Entering Optical Circuit Switch domain.", pos: pOcs });
    
    // Step 5: OPTICAL_JUMP (Immediately after reflection)
    steps.push({ title: "OPTICAL_JUMP", desc: "MEMS mirror reflection creates direct light path.", pos: lerp(pOcs, pDest, 0.3) });
    
    // Step 6: POD_INGRESS (Entering remote group interface)
    steps.push({ title: "POD_INGRESS", desc: "Data arrival at remote group interface.", pos: lerp(pOcs, pDest, 0.7) });
    
    // Step 7: TARGET_EXPERT (Exactly on destination node)
    steps.push({ title: "EXPERT_READY", desc: `Token delivered to ${dest.id}. Latency: 140ns.`, pos: pDest });

    currentPathData = { steps, index: 0, source: src, target: dest };
    
    createStepParticle();
    pathControls.style.display = 'flex';
    simulatePathBtn.innerText = "RESET_TRACE";
    updatePathHUD();
}

function lerp(p1, p2, t) {
    return {
        x: p1.x + (p2.x - p1.x) * t,
        y: p1.y + (p2.y - p1.y) * t,
        z: p1.z + (p2.z - p1.z) * t
    };
}

simulatePathBtn.addEventListener('click', initializeTrace);

nextHopBtn.addEventListener('click', () => {
    if (currentPathData.index < currentPathData.steps.length - 1) {
        currentPathData.index++;
        updatePathHUD();
    }
});

prevHopBtn.addEventListener('click', () => {
    if (currentPathData.index > 0) {
        currentPathData.index--;
        updatePathHUD();
    }
});

// Event Listeners for UI
scopeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentScope = e.target.value;
        updateUI();
        
        let zoomDist = 550;
        if (currentScope === 'bb') zoomDist = 200;
        if (currentScope === 'group') zoomDist = 550;
        if (currentScope === 'pod') zoomDist = 1200;
        
        zoomLabel.innerText = `RADAR_RANGE: ${zoomDist}`;
        zoomScale.value = zoomDist;
        
        const currentPos = camera.position;
        const dist = Math.sqrt(currentPos.x**2 + currentPos.y**2 + currentPos.z**2);
        if (dist !== 0) {
            const factor = zoomDist / dist;
            camera.position.set(currentPos.x * factor, currentPos.y * factor, currentPos.z * factor);
        }
        
        updateGraph();
    });
});

groupsScale.addEventListener('input', (e) => {
    activeGroups = parseInt(e.target.value);
    groupsLabel.innerText = `NODE_COUNT: ${activeGroups}`;
    updateGraph();
});

showIci.addEventListener('change', updateGraph);
showCopper.addEventListener('change', updateGraph);
showOcs.addEventListener('change', (e) => {
    updateUI();
    updateGraph();
});

showHostLinks.addEventListener('change', updateGraph);

showLabels.addEventListener('change', (e) => {
    const visible = e.target.checked;
    MyGraph.traverse(obj => {
        if (obj.name === 'node-label') {
            obj.visible = visible;
        }
    });
});

showTray.addEventListener('change', updateGraph);

ocsLinksPerBoard.addEventListener('input', (e) => {
    ocsLinksLabel.innerText = `OCS_CHANNELS: ${e.target.value}`;
    updateGraph();
});

simulateFaults.addEventListener('change', updateGraph);

zoomScale.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    zoomLabel.innerText = `RADAR_RANGE: ${val}`;
    const currentPos = camera.position;
    const dist = Math.sqrt(currentPos.x**2 + currentPos.y**2 + currentPos.z**2);
    if (dist === 0) return;
    const factor = val / dist;
    camera.position.set(currentPos.x * factor, currentPos.y * factor, currentPos.z * factor);
});

updateUI();
updateGraph();
