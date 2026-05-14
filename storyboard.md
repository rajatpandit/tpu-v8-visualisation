# Executive Storyboard: TPU 8i & The Agentic Infrastructure Shift

**Target Audience:** Senior Tech Executives
**Core Objective:** Demonstrate how specialized infrastructure (TPU 8i) and network topology (Boardfly) solve the bottlenecks of Agentic AI while diversifying provider risk.

---

## Slide 1: The Agentic Shift
**Headline:** From Models to Agents: Why Your Infrastructure Must Bifurcate.

*   **The Narrative:** Traditional AI was "predictive" (one-shot). Agentic AI is "iterative" (multi-step logic, tool use, long-term memory). This transition creates a fundamental shift from being **Compute-Bound** to **Memory-Bound**.
*   **The Message:** We can no longer use a "one-size-fits-all" chip. The TPU 8 generation is the first to recognize this by splitting into two specialized paths:
    *   **TPU 8t (Training):** Brute force for model creation.
    *   **TPU 8i (Inference/Logic):** High-concurrency logic for Agentic execution.
*   **Key Takeaway:** To support agents, the infrastructure must prioritize "Time-to-First-Token" and "KV Cache Capacity" over raw FLOPS.

---

## Slide 2: Solving the "Memory Wall"
**Headline:** Boardfly Topology: A New Standard for Distributed Intelligence.

*   **The Narrative:** Agentic AI relies on Mixture-of-Experts (MoE) architectures where data must travel instantly between "expert" chips. Traditional "Torus" networks are too slow, creating a bottleneck (The Memory Wall).
*   **Technical Advantage:**
    *   **384 MB On-Chip SRAM:** Moves the "thinking" (KV Cache) from slow external memory directly onto the silicon.
    *   **7-Hop Diameter:** Using Optical Circuit Switching (OCS) to flatten the network, reducing logic latency by 50%.
*   **Visual/Demo:** Use the **Interactive Logic Trace** on the [Boardfly Visualization](https://rajatpandit.github.io/tpu-v8-visualisation/) to walk through the 7-hop journey manually.

### The Contrast: Legacy 3D Torus vs. Boardfly
*Use this to explain the 'Why' before starting the trace.*

*   **The Old Way (3D Torus):** "In our previous generation (TPU v7), we used a 3D Torus grid. To get this same token from Group A to Group B, the system would have to 'hop' through 16 different intermediate chips. Every chip along that path would have to pause its own work to route our token. This created 'noisy neighbors' and unpredictable lag."
*   **The Boardfly Advantage:** "By contrast, Boardfly and Optical Switching allow us to bypass the middle-men. We go from 16 hops down to 7. We aren't just faster; we are more predictable. That predictability is what allows an agent to maintain a coherent 'chain of thought' without stalling."

### Demo Script: The 7-Hop Logic Trace
*Trigger 'INITIALIZE_TRACE' to begin. Use 'NEXT' for each step.*

1.  **Hop 0 (Origin):** "A reasoning token is generated. At this stage, the model has decided it needs a specialized expert (e.g., Math or Coding) located elsewhere in the pod."
2.  **Hop 1 (ICI Ring):** "First, the token syncs across the local Inter-Chip Interconnect ring. Total latency: < 10ns."
3.  **Hop 2 (Tray Exit):** "The data moves to the high-radix external ports of the hardware tray, preparing to leave the local group."
4.  **Hop 3 (Copper Mesh):** "We traverse the high-speed copper mesh. Within these 32 chips, communication is effectively instant."
5.  **Hop 4 (OCS Ingress):** "The token hits the Optical Circuit Switch. This is where the network 'flattens'."
6.  **Hop 5 (Optical Jump):** "MEMS mirrors reflect the light beam. No electrical conversion. No processing delay. Just light speed."
7.  **Hop 6 (Pod Ingress):** "The token enters the destination group's fabric halfway across the data center."
8.  **Hop 7 (Expert Ready):** "Landing. The expert receives the token. Total end-to-end journey: **7 hops and 140 nanoseconds**. This is how we scale Agentic logic."

---

## Slide 3: Strategic Resilience & Ecosystem Value
**Headline:** Maximizing ROI through Provider Diversification and Systemic Co-Design.

*   **Message 1: Risk Mitigation.** As AI becomes the core of your business, "Single-Provider Lock-in" is your greatest risk. Google’s dual-partner strategy (Broadcom for 8t / MediaTek for 8i) creates a resilient, multi-vendor supply chain for your AI core.
*   **Message 2: Value Maximization.** The TPU 8i isn't just a chip; it’s an **AI Hypercomputer**.
    *   **80% Improvement** in Performance-per-Dollar.
    *   **2x Gain** in Performance-per-Watt.
    *   **Full-Stack Efficiency:** Pairing TPU 8i with Axion (Arm-based) CPUs eliminates the "Host Bottleneck."
*   **Key Takeaway:** A robust AI ecosystem plan requires infrastructure that is as diverse as the models it runs.
