# TPU v8i Boardfly Topology Specifications

This document defines the objects, dependencies, linkages, and rules for the TPU v8i Boardfly network topology, distilled from `research.md`.

## 1. Object Definitions

*   **TPU Chip (Accelerator)**: The fundamental compute unit (codenamed "Zebrafish"), optimized for inference with 288GB HBM and 384MB SRAM.
*   **Building Block (BB) / Board / Tray**: The physical hardware unit housing compute and host resources.
*   **Group (Localized Group)**: A cluster of multiple Building Blocks sharing dense local connectivity.
*   **Pod**: The maximum scaling unit aggregating multiple Groups.
*   **Optical Circuit Switch (OCS)**: An opto-mechanic switch using MEMS mirrors for zero-latency light-path routing.
*   **Host CPU**: Google's proprietary Axion Arm-based processor handling control plane and data ingest.

## 2. Object Dependencies & Hierarchy

*   **Chip Level**: Exactly 4 TPU Chips belong to 1 Board.
*   **Board Level**: Exactly 8 Boards belong to 1 Group.
*   **Group Level**: Up to 36 Groups belong to 1 Pod.
*   **Host Level**: Exactly 2 Host CPUs belong to 1 Board. Each Host is directly associated with a subset of 2 TPU chips on that board.

## 3. Linkages & Interconnects

*   **Internal ICI (Inter-Chip Interconnect)**:
    *   **Type**: High-bandwidth ring.
    *   **Scope**: Intra-Board (Local to the 4 chips on a tray).
    *   **Description**: Forms a closed loop between the 4 chips on a board.
*   **Copper Mesh**:
    *   **Type**: Short-run, low-latency copper cabling.
    *   **Scope**: Intra-Group (Between the 8 boards in a group).
    *   **Description**: Fully connects the 8 boards to one another, creating a dense local compute domain.
*   **Optical Long-Haul**:
    *   **Type**: Opto-mechanic pathway via OCS.
    *   **Scope**: Inter-Group (Connecting groups across the pod).
    *   **Description**: Links originating from individual chips on the boards route through the OCS to reach other groups.
*   **Host-TPU Link**:
    *   **Type**: Local bus/RDMA.
    *   **Scope**: Intra-Board.
    *   **Description**: Connects 1 Host CPU to 2 TPU chips (2:1 ratio).

## 4. Network Constructors (Algorithmic Logic)

To construct the Boardfly graph programmatically:

1.  **Nodes**:
    *   Instantiate `N` Groups.
    *   In each Group, instantiate 8 Boards.
    *   In each Board, instantiate 4 Chips and 2 Hosts.
2.  **ICI Links**:
    *   For each board, create directed/bidirectional links forming a ring: `C0 -> C1 -> C2 -> C3 -> C0`.
3.  **Copper Mesh Links**:
    *   For each group, iterate through all unique pairs of boards `(Bi, Bj)`. Create a link connecting them (typically represented by connecting `C0` of `Bi` to `C0` of `Bj`).
4.  **Optical OCS Links**:
    *   Create a central node representing the OCS Switch.
    *   Connect nodes (chips) from each group to this central OCS node.

## 5. Rules & Constraints

### Count Rules
*   **Chips per Board**: Fixed at 4.
*   **Boards per Group**: Fixed at 8.
*   **Chips per Group**: Fixed at 32.
*   **Groups per Pod**: Max 36.
*   **Total Chips per Pod**: Max 1,152 (typically 1,024 active).
*   **Hosts per Board**: Fixed at 2.
*   **TPU-to-CPU Ratio**: Fixed at 2:1.

### Connectivity Rules
*   **Port Allocation**: Each 4-chip Board has exactly 16 external ports.
    *   **11 ports** are dedicated to the Intra-Group Copper Mesh.
    *   **5 ports** are dedicated to the Inter-Group Optical OCS links.
*   **Connection Trigger**:
    *   **ICI Ring**: Always connected.
    *   **Copper Mesh**: Connected when building a Localized Group.
    *   **Optical Links**: Active when scaling to Full Pod or multi-group communication.
*   **Constraint**: No Board may exceed its allocation of 5 optical links to the OCS network.
