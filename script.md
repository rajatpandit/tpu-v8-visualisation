# Demo Script & Presentation Guide

## Setup & Preparation
1. Open `slides/index.html` in your primary web browser (the audience view).
2. Press the **`S`** key on your keyboard to open the **Speaker Notes** window. Move this window to your presenter screen.
3. Open a separate tab with the [Boardfly Visualization](https://rajatpandit.github.io/tpu-v8-visualisation/) and have it ready for the interactive demo on Slide 3.

---

## Slide 1: Title Slide
**Visual:** TPU 8i / The Agentic Shift

**Talking Points:**
*   "Welcome, everyone. Today we are going to discuss the next major evolution in AI."
*   "We'll explore how specialized infrastructure—specifically the TPU 8i and the new Boardfly network topology—solves the critical bottlenecks of Agentic AI."
*   "Crucially, we'll also look at how this shift diversifies provider risk and maximizes your ROI."

---

## Slide 2: From Models to Agents
**Visual:** From Models to Agents / Why Your Infrastructure Must Bifurcate

**Talking Points:**
*   **The Narrative:** "Traditional AI was 'predictive'—a one-shot answer. Agentic AI is 'iterative'. It requires multi-step logic, tool use, and long-term memory. This transition creates a fundamental shift. We are moving from being Compute-Bound to being **Memory-Bound**."
*   **The Message:** "Because of this, we can no longer rely on a 'one-size-fits-all' chip. The TPU 8 generation is the first to recognize this reality by splitting into two specialized paths:"
    *   **TPU 8t (Training):** Built for the brute-force compute needed for model creation.
    *   **TPU 8i (Inference/Logic):** Built for high-concurrency logic and Agentic execution.
*   **Key Takeaway:** "To support true AI agents, your infrastructure must prioritize 'Time-to-First-Token' and 'KV Cache Capacity' over raw FLOPS."

---

## Slide 3: Boardfly Topology (Interactive Demo)
**Visual:** Boardfly Topology / A New Standard for Distributed Intelligence

**Talking Points - Part 1: The "Why"**
*   "Agentic AI relies on Mixture-of-Experts (MoE) architectures where data must travel instantly between 'expert' chips. Traditional 'Torus' networks are too slow, creating what we call 'The Memory Wall'."
*   "We solve this with the **Boardfly Topology**:"
    *   **384 MB On-Chip SRAM:** We move the 'thinking' (KV Cache) from slow external memory directly onto the silicon.
    *   **7-Hop Diameter:** We use Optical Circuit Switching (OCS) to flatten the network, reducing logic latency by 50%.
*   "In our previous generation, we used a 3D Torus grid. Getting a token from A to B meant hopping through 16 intermediate chips, all of which had to pause their own work to route the token. It created 'noisy neighbors' and unpredictable lag. Boardfly bypasses the middle-men, dropping from 16 hops to 7. We aren't just faster; we are more predictable."

**Talking Points - Part 2: The Visualization Demo**
*(Switch to the [Boardfly Visualization Tab](https://rajatpandit.github.io/tpu-v8-visualisation/))*
*(Trigger 'INITIALIZE_TRACE' on the visualization to begin. Click 'NEXT' for each step.)*

1.  **Hop 0 (Origin):** "A reasoning token is generated. The model decides it needs a specialized expert (e.g., Math or Coding) located elsewhere in the pod."
2.  **Hop 1 (ICI Ring):** "First, the token syncs across the local Inter-Chip Interconnect ring. Total latency: under 10 nanoseconds."
3.  **Hop 2 (Tray Exit):** "The data moves to the high-radix external ports of the hardware tray, preparing to leave the local group."
4.  **Hop 3 (Copper Mesh):** "We traverse the high-speed copper mesh. Within these 32 chips, communication is effectively instant."
5.  **Hop 4 (OCS Ingress):** "The token hits the Optical Circuit Switch. This is where the network 'flattens'."
6.  **Hop 5 (Optical Jump):** "MEMS mirrors reflect the light beam. There is no electrical conversion and no processing delay. Just light speed."
7.  **Hop 6 (Pod Ingress):** "The token enters the destination group's fabric halfway across the data center."
8.  **Hop 7 (Expert Ready):** "Landing. The expert receives the token. The total end-to-end journey is **7 hops and 140 nanoseconds**. This is exactly how we scale Agentic logic."

*(Switch back to the slides)*

---

## Slide 4: Maximizing ROI
**Visual:** Maximizing ROI / Strategic Resilience & Ecosystem Value

**Talking Points:**
*   **Risk Mitigation:** "As AI becomes the core of your business, 'Single-Provider Lock-in' becomes your greatest risk. Google’s dual-partner strategy—partnering with Broadcom for the 8t and MediaTek for the 8i—creates a resilient, multi-vendor supply chain for your AI core."
*   **Value Maximization:** "The TPU 8i isn't just a chip; it’s an AI Hypercomputer. It delivers an **80% improvement** in Performance-per-Dollar and a **2x gain** in Performance-per-Watt."
*   "Furthermore, pairing TPU 8i with Axion Arm-based CPUs eliminates the 'Host Bottleneck', providing full-stack efficiency."
*   **Key Takeaway:** "A robust AI ecosystem plan requires infrastructure that is as diverse and resilient as the models it runs."