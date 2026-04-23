# TPU v8i Boardfly Topology Visualizer

An interactive 3D visualization of Google's eighth-generation Tensor Processing Unit (TPU 8i) network topology, codenamed "Boardfly".

This project visualizes the Dragonfly-inspired hierarchical network architecture described in the specifications, demonstrating how TPU chips, host CPUs, and Optical Circuit Switches (OCS) interconnect at various scales.

## Features

- **Hierarchical Visualization**: View the structure at Building Block (Single Tray), Localized Group (32 Chips), and Full Pod (Multi-Group) scales.
- **Interactive 3D Scene**: Click and drag to rotate, scroll to zoom.
- **Custom Geometries**: Accurately represents hardware components (trays, chips, hosts) based on reference designs.
- **Specs Controls**: Toggle link visibility, label display, and simulate fault tolerance based on technical constraints.
- **Educational Panel**: A built-in guide on the right side to help users understand the architecture.

## Files

- `index.html`: The main interface and layout (ready for GitHub Pages).
- `tpu_visualization.js`: The 3D rendering and interaction logic.

## How to Use

Simply open `index.html` in any modern web browser.

To host this on GitHub Pages:

1. Push these files to a repository named `tpu-v8-visualisation`.
2. Enable GitHub Pages in settings pointing to the root of the main branch.

## Tech Stack

- [Three.js](https://threejs.org/) (via CDN)
- [ThreeForceGraph](https://github.com/vasturiano/three-forcegraph) (via CDN)
