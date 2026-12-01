# Narrative Arc & 3Blue1Brown Pedagogy

This reference translates 3Blue1Brown's teaching principles into a repeatable structure for research papers and ideas.

## Pre-Flight Research Protocol (Before Any Slide Design)

Never start generating slides or animations on a shallow skim:
1. **Read the full paper/idea** (including Appendix, Limitations, and experimental details).
2. **Search the web for positioning**: locate the paper in its research lineage (what it builds on, what concurrent papers tackle the same bottleneck, what official demo assets exist, and how the community evaluates it).
3. **Tag the work explicitly** across orthogonal axes:
   - **Constraint / Supervision**: e.g., `强约束` (explicit 3D/pose/flow/depth supervision), `自约束` (self-supervised / cycle / photometric / temporal consistency), `弱约束`
   - **Task Paradigm**: e.g., `重建` (reconstruction), `生成` (generation), `跟踪` (tracking), `编辑` (editing)
   - **Inference / Representation**: e.g., `逐场景优化` vs. `前馈 Feed-Forward`, `4DGS`, `Deformable 3DGS`, `Diffusion`

## The 5-Act Research Structure

Every slide or scene belongs to one of five acts, forming a single continuous train of thought rather than disconnected slides:

### Act 1 & Act 2: Tags, Story & Prior Gaps (Keep Crisp: 1–2 Slides Max)
- **Do not over-invest space in generic background.** Give a sharp 10-second map (Tags + Field Positioning + Story), name 2–3 concrete prior methods with their exact failure mode (1 example each), and immediately bridge to *which exact shortcomings* this paper solves. Reserve the deep dive for Act 3.

### Act 3: Proposed Method, Open-Box Networks, Deep Equation Audit & Training Dynamics (55%+ of Depth)
- **Problem-First Entry (Mandatory for Every Module)**: Before explaining *how* any module, representation, or loss works, explicitly open with: **"What exact shortcoming does this solve, and why was it introduced?"** and clearly label **prior work** vs. **proposed by this paper**.
- **Two-Level Formula Audit (Block-Level + Atomic-Level — Mandatory)**:
  - Never leave a helper function (e.g., $f(\cdot)$) or intermediate term (e.g., $w_{i_3}\mathbf{n}_j l_j$) as a vague one-word label.
  - **Level 1 — Block-Level Meaning (分块含义)**: First partition the equation into its semantic blocks (e.g., for $\boldsymbol{\mu}_i = \underbrace{f(\mathbf{w}_i, \mathbf{v}_{j_1}, \mathbf{v}_{j_2}, \mathbf{v}_{j_3})}_{\text{Block A: 面片内切向定位}} + \underbrace{w_{i_3}\mathbf{n}_j l_j}_{\text{Block B: 法向悬停偏移}}$) and explain what each *block* achieves geometrically/physically and why the two blocks must be combined.
  - **Level 2 — Atomic-Level Provenance & Physics Audit (逐变量/函数审计)**: For **every single variable and helper function**, explicitly answer:
    1. **Explicit Mathematical Form**: Write out helper functions explicitly (e.g., $f(\mathbf{w}, \mathbf{x}, \mathbf{y}, \mathbf{z}) = w_1\mathbf{x} + w_2\mathbf{y} + (1-w_1-w_2)\mathbf{z}$).
    2. **Trainability & Provenance Tag (是不是训练出来的？)**:
       - `[解析计算·不训练]` — Deterministic closed-form math/geometry (e.g., barycentric interpolation $f$, cross-product normal $\mathbf{n}_j$, scale factor $l_j$).
       - `[可学习参数·直接优化]` — Per-primitive parameter updated directly by backprop (e.g., logical coordinates $\mathbf{w}_i$, base scale $\mathbf{s}_i$, opacity $\sigma_i$).
       - `[网络预测·由网络权重训练]` — Output of a neural network (e.g., $\Delta\mathbf{v}_i$ from RMD-Net, $\Delta\mathbf{w}_i$ from RGD-Net).
       - `[外部输入·不训练]` — Supplied externally or pre-extracted (e.g., coarse guide mesh $\mathbf{v}_j$ from TSDF / SMPL / ARAP).
    3. **Physical / Geometric Meaning**: Why this exact mathematical form makes physical sense (e.g., why numerator/denominator in $l_j$ normalizes hover distance by facet size).
    4. **Concrete Step-by-Step Computation**: Walk through the actual calculation order or a concrete toy numerical/geometric example.
- **Open-Box Network Inspection (Mandatory)**:
  - Never draw a proposed network as an opaque rectangle. Always check the **Appendix / Implementation Details** (and official code if available) to specify:
    1. **Exact architecture** (MLP depth/width, positional encoding, PointNet/GNN/Transformer/HashGrid, activations).
    2. **Exact input → hidden → output tensor shapes & dataflow**.
    3. **Why this architecture fits the problem** (honestly note any detail omitted by the paper rather than guessing).
- **Training Deep-Dive: What / Why / How + Visual Training Dynamics (Mandatory)**:
  - **1. What Is Being Trained? (Parameter Inventory)**: Present an explicit split of **all trainable parameters** ($\Theta$: network weights + learnable primitive attributes) vs. **non-trainable quantities** (analytic functions, frozen inputs).
  - **2. Why Train Them?**: Explain *why* each trainable group cannot be fixed analytically and what visual/physical discrepancy its gradients resolve.
  - **3. How Is It Trained? (Forward → Loss → Backward)**:
    - Training stages / warmup / densification schedule (from paper + Appendix).
    - **Exact Loss Breakdown**: Decompose every term ($\mathcal{L}_{\mathrm{L1}}$, $\mathcal{L}_{\mathrm{SSIM}}$, geometry/temporal regularizers, weights $\lambda$), what artifact each term penalizes, and trace **where gradients (`∇`) flow back**.
  - **4. Visual Training Evolution (`[ANIMATED_CONCEPT]`)**: Include an animated visualization (with an interactive iteration slider, e.g. `Iter 0 → Mid → Converged`) showing how the reconstructed 3D/4D scene visibly transforms during training — from noisy/coarse initialization, through gradient-driven vertex refinement & Gaussian roaming/hovering, to a sharp converged reconstruction alongside a live dropping loss curve.
- **Rigorous LaTeX Notation (Mandatory)**:
  - Scalars: italic lowercase ($t, \alpha, \lambda, N$)
  - Vectors: bold lowercase — `\mathbf{x}, \mathbf{p}, \mathbf{v}` for Latin; `\boldsymbol{\mu}, \boldsymbol{\theta}, \boldsymbol{\omega}` for Greek
  - Matrices / Tensors: bold uppercase — `\mathbf{R}, \mathbf{T}, \mathbf{K}, \mathbf{J}` for Latin; `\boldsymbol{\Sigma}, \boldsymbol{\Lambda}` for Greek
  - Sets / Spaces / Losses / Lie Groups: `\mathcal{L}, \mathcal{G}, \mathbb{R}^3, \mathrm{SE}(3), \mathrm{SO}(3)`
  - Multi-letter subscripts & operators: upright `\mathrm{obs}, \mathrm{static}, \mathrm{def}, \operatorname{diag}, \operatorname{argmin}`
  - Match the original paper's symbols faithfully; if the paper overloads a symbol, disambiguate explicitly.

### Act 4: Experiments & Metric Intuition
- **Explain the experimental design clearly**:
  - What **datasets / benchmarks** are used and what challenges each tests (e.g., monocular vs. multi-view, fast non-rigid motion, camera motion).
  - What **baselines** are compared against and whether the comparison is apples-to-apples.
- **Explain every metric visually before showing scores**:
  - Viewers often nod at "PSNR +1.8 dB" or "EPE -22%" without feeling what that means.
  - Spend one crisp beat visually demonstrating what each key metric measures (e.g., pixel-wise squared error vs. perceptual patch similarity vs. 3D endpoint error vs. temporal consistency).
- **Main Results + Ablations**:
  - Highlight not just the headline table, but the **ablation study** — show quantitatively and visually which module actually drove which gain.
  - For a **published/completed paper**: present verified numbers and real visual comparisons (`[PAPER_ASSET]`) or mark missing empirical checks as `[NEEDS_REPRO]`.
  - For a **research idea (pre-experiment)**: replace "Results" with **Expected Verification & Failure Tests** — what metrics *should* move, what ablation would falsify the hypothesis, and which concrete `[NEEDS_REPRO]` experiments need to be run first.

### Act 5: Critique, Limitations & Open Loops
- Bring back the opening visual from Act 1 and show how the new method resolves it.
- **Author Self-Critique First, Then Expand**:
  1. Start directly from the **Limitations / Failure Cases** acknowledged by the authors themselves.
  2. Expand with independent critical analysis: hidden assumptions (e.g., known camera poses, bounded scene, small inter-frame motion), failure regimes, compute/memory bottlenecks, and promising follow-up directions.
- Never turn a paper explainer into hype.

- **Per-Section Original-Text Summary (Mandatory)**: Close every Act (Act 1 through Act 5) with a crisp **Section Takeaway** card/block that summarizes that part using the **original paper's own phrasing or key verbatim sentence** (e.g., citing `Sec. 3.1` or `Abstract`), paired with a concise 1-line translation/distillation if the deck is in Chinese. This anchors the visual intuition directly back to the paper's exact terminology.

## Visual Craft Rules (3b1b Discipline)

- **One thing changes while context stays stable**: Avoid wiping the entire screen between consecutive steps of the same derivation. Keep the coordinate frame, timeline, or base equation anchored while only the active term transforms.
- **Define every visual primitive before composing**: Before plotting a cloud of dots, curves, or Gaussians, show what *one single dot/arrow/ellipsoid* represents.
- **Semantic Color Locking**: Once a color represents a concept (e.g., Blue = input observation, Purple = time $t$, Gold = deformation/motion field, Coral = error/residual, Teal = reconstructed target), keep that mapping consistent across the entire deck/video.
- **Generous Whitespace & Legibility**: Design so every label and formula is comfortable to read even on a small screen. Clear elements once their job is done.
- **No Unnecessary 3D**: Use 2D projections or slices whenever they explain the math more cleanly; use 3D/4D motion only when spatial depth or temporal trajectory is essential to the insight.
