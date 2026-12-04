# Interactive Animated HTML Slide Deck Guide

The default deliverable of `3b1b_viewer` is a self-contained, PPT-like **animated HTML slide deck** (`deck.html`). It combines the presentation ergonomics of slides (one principle per slide, click/scroll/arrow navigation) with the visual intuition of 3Blue1Brown (live Canvas/SVG animations, color-coded living equations, and step-by-step reveals).

## Interaction & Navigation Contract

Every generated `deck.html` must support:

1. **Slide-by-Slide & Beat-by-Beat Navigation**:
   - `→` / `Space` / `PageDown` / Click-next / Mouse-wheel down (debounced) → advances to the next animation beat on the current slide, or smoothly transitions to the next slide once all beats on the current slide have played.
   - `←` / `PageUp` / Click-prev / Mouse-wheel up (debounced) → goes back to the previous beat or slide.
   - `R` → replays the current slide's animation from the beginning.
   - `G` → toggles slide overview / act jump bar.
   - `N` → opens the built-in **Feedback Capture Panel** (inspired by `manim-skill`'s viewer): clicking **Capture (`T`)** records `[Slide X · Beat Y · Title]: <your note>` so the user can copy structured notes back to the agent for targeted iteration.
2. **Continuous Motion & Clean Lifecycle**:
   - Each slide registers an `enter(beat)`, `update(dt, t)`, and `exit()` hook on its Canvas/SVG controller.
   - Only the active slide runs its `requestAnimationFrame` loop (zero wasted CPU on off-screen slides).
   - Entering a slide triggers its signature animation smoothly; stepping through beats transforms existing objects in place rather than abruptly swapping static cards.

## Visual & Layout Architecture

- **Canvas**: Dark mathematical backdrop (`#0D1117`) with subtle grid or radial depth, never bright white PPT clutter.
- **Typography**:
  - Math: **KaTeX** (loaded via CDN with graceful fallback) styled in Computer Modern proportions, with `\textcolor{...}{...}` or semantic CSS classes matching diagram colors.
  - Labels/Titles: Clean sans-serif (`Inter`, `-apple-system`, `PingFang SC`, `Noto Sans SC`).
- **Slide Composition (One Principle Per Slide)**:
  - **Top bar (slim)**: Act pill (`Act 1 · Motivation`, `Act 3 · Method`, etc.) + concise slide question/title (max 1 line) + Asset Integrity badge (`[ANIMATED_CONCEPT]`, `[PAPER_ASSET]`, or `[NEEDS_REPRO]`).
  - **Main Stage (70–75% of viewport)**: High-craft interactive/animated SVG or HTML5 Canvas (or embedded `<video>`/`<img>` for `[PAPER_ASSET]`, or structured Reproduction Card for `[NEEDS_REPRO]`).
  - **Formula & Symbol Strip (bottom or side, 20–25%)**:
    - The active equation rendered with KaTeX — use `\underbrace{...}_{\text{Block meaning}}` for **Block-Level** grouping and explicitly write out helper functions like $f(\cdot)$ rather than leaving them opaque.
    - **Provenance-Tagged Symbol Legend**: Every symbol/function chip carries its semantic color, its **trainability/provenance tag** (`[解析·不训练]` / `[可学习]` / `[网络预测]` / `[外部输入]`), and its physical/geometric meaning.
  - **Training Dynamics Slide (Mandatory for Optimization/Learning Papers)**:
    - Include an interactive **Training Progress Slider (`Iter 0 → Converged`)** animating how the 3D/4D primitives, mesh, and loss curve evolve during optimization, paired with an explicit **Trainable vs. Non-Trainable Parameter Table** and **Forward → Loss → Backward (`∇`)** dataflow.
  - **End-to-End Worked Case Study Slide (Mandatory before Act 5)**: Include one dedicated slide with a step-by-step interactive tracker (e.g., 5–6 stages) tracing **concrete numeric entities** (e.g., an on-surface point, a near-band floater, and an out-of-band outlier) all the way from initialization through every equation to the final reconstructed output.
  - **Built-in Theme Toggle**: `deck-engine.js` automatically provides a `☀ 浅色` / `☾ 3b1b深色` toggle (shortcut `D`), adapting CSS variables and Canvas grid/ink cleanly.
- **Stage-First Viewport Budget & Collapsible Panels (Zero Crushed Visuals)**:
  - `.stage` is protected by `min-height: 46vh` and `.formula-strip` is capped at `max-height: 36vh` with internal scroll (`wheel` inside scrollable panels will not accidentally flip slides), so rich formulas or captions **never crush the top visualization**.
  - `deck-engine.js` automatically adds a **collapse/expand toggle (`▾ 收起说明 (F)` / `▴ 展开公式说明 (F)`)** to every `.formula-strip` (shortcut **`F`**) so viewers can fold the bottom text to view the 3D/2D stage at ~85% viewport height, AND automatically adds a **`⚙ 收起` / `⚙ 参数`** toggle to any `.stage-controls` containing sliders/buttons so parameter bars never obstruct the canvas.
  - Keep on-stage beat captions concise (1–3 crisp sentences); for long secondary proofs, quotes, or extended tables, prefer collapsible panels or tabs.
- **Responsive Readability**: Must look crisp at 1440×900, 1280×720, and narrow/phone widths without overlapping labels or clipped math.

## Designing Great Per-Slide Animations

- **3D / 4D Geometry & Correspondence Simulation Deserve Real 3D Rendering**: For 3D/4D Vision papers (meshes, normals, 3D Gaussians, camera rays, TSDF voxel fusion, deformation fields), use `PaperDeck.createOrbit3D(canvas)` (built into `deck-engine.js` with zero external dependencies) so the user can see genuine 3D volume, perspective depth, and **drag with the mouse to orbit** in real time. For any multi-stage calculation (e.g., Step 0 ray depth rendering → Step 1 voxel projection → Step 2 subtraction & truncation → Step 3 multi-camera fusion), animate the **exact correspondence** step-by-step in 3D with a live numeric readout HUD and interactive slider so every variable ("what is computed with respect to what") is visually unmistakable.
- **Zero Unrendered Formulas Anywhere**: Always include KaTeX `auto-render` (`contrib/auto-render.min.js`) and call `PaperDeck.renderMath(container)` after any dynamic `innerHTML` swap (tabs, tables, detail panels). Inside inline `$...$` in HTML, prefer `\lt` / `\gt` over bare `<` / `>` to avoid HTML parser ambiguity, and never leave raw ASCII math (`v_j1`, `f^t`, `L_SCP`, `CD_L1`) in HTML text or tables.
- **Explicit Attribution (Prior Work vs. Proposed)**: Whenever introducing networks, losses, or modules, explicitly tag whether each component is **prior work (and why it fails)** or **newly proposed by this paper**, and dedicate a full slide if a core design decision (like abandoning timestamp $t$) needs deep intuitive analysis.
- **Interactive Controls Where Helpful**: A small time slider ($t \in [0, 1]$), hover height slider, or "Before / After" switch lets the viewer *play* with the math on that slide, deepening intuition far beyond a static slide.
- **Keep Beats Short**: Aim for 2–4 animation beats per slide, each lasting 0.6–1.5 seconds with smooth cubic easing (`easeInOutCubic`).

## Fast Static Checklist Before Delivering `deck.html` (Zero Browser Token Cost)

Skip automated browser screenshot QA by default (only run it if the user explicitly asks). Before handing `deck.html` to the user, verify statically:
1. **HTML-Native Beat Captions (Root Fix)**: Store beat captions containing LaTeX in `<div class="beat-captions" hidden><p>Beat 1 ...</p><p>Beat 2 ...</p></div>` inside each `<section class="slide">` instead of JS string arrays (`deck-engine.js` automatically displays and KaTeX-renders the active beat's `<p>`). This eliminates JS quote collisions (`s_{k'}`) and backslash escaping bugs (`\nabla`, `\tau`, `\beta`) at the root.
2. **Inline JS & KaTeX Static Check (Mandatory, 0.1s)**:
   - Run `node -e "const fs=require('fs'),h=fs.readFileSync('deck.html','utf8'),m=h.match(/<script>([\s\S]*?)<\/script>/);new Function(m[1]);console.log('JS OK');"`.
   - Verify **zero Unicode `·` inside `\text{...}`** (KaTeX renders `·` inside `\text{...}` as red `\cdotp` — use `:` or `—` instead), zero bare `<`/`>` inside inline `$...$` (use `\lt`/`\gt`), and zero raw ASCII math (`f^t`, `L_SCP`, `CD_L1`) in HTML tables/cards.
   - Verify every core formula & loss term includes **strict variable correspondence + a worked numeric example**, not just an abstract label.
3. All referenced `assets/` files exist (prefer native PNGs or `<object type="application/pdf">` for vector PDFs from arXiv rather than lossy rasterization).
2. Multi-equation display blocks use `\begin{aligned}...\end{aligned}` so they never clip horizontally.
3. Canvas titles/labels leave clearance below `.stage-controls` (e.g., `y >= 52px` when a top-right slider exists).
4. Every core formula has Block-Level + Atomic-Level provenance tags (`[解析·不训练]` / `[可学习]` / `[网络预测]` / `[外部输入]`), and `[NEEDS_REPRO]` slots never fabricate results.
