# 4D Vision (4DV) Patterns & Empirical Integrity

4D Vision (dynamic 3D reconstruction, 4D Gaussian Splatting, dynamic NeRF, point tracking, 4D generation, scene flow, monocular dynamic depth/pose) has a special property: **conceptual math can be animated cleanly, while real visual quality and failure artifacts depend on real scenes and real renders.**

## The Cardinal Rule: Never Fabricate Empirical Visuals

When explaining a 4DV paper or research idea, strictly separate three categories of visuals and track every single one in `asset-manifest.md`:

| Tag | Meaning | How to Render in the Deck / Video |
| :--- | :--- | :--- |
| `[ANIMATED_CONCEPT]` | Mathematical, geometric, or algorithmic intuition (e.g., 3D Gaussian covariance rotation, hexplane factorization, SE(3) warp field, epipolar geometry, alpha compositing). | Animate directly with Canvas/SVG/Three.js or Manim. Explicitly show geometric primitives, axes, and live equations. |
| `[PAPER_ASSET]` | Authentic figure, diagram, GIF, or video clip taken from the paper, supplementary material, or official project demo page. | Embed directly (image/video/side-by-side slider) with exact source attribution (e.g., `Paper Fig. 4`, `Project Page — Dynamic Lego`). |
| `[NEEDS_REPRO]` | A qualitative failure case, baseline comparison, or ablation visual that **does not exist in the provided paper/demo** and must be reproduced by running code. | **DO NOT fake it with synthetic cartoons pretending to be real renders.** Render a clean, high-contrast **Reproduction Slot Card** (see template below) so the researcher knows exactly what experiment to run and where to drop the resulting clip. |

## What a `[NEEDS_REPRO]` Slot Must Specify

Every `[NEEDS_REPRO]` placeholder in `asset-manifest.md` and in `deck.html` should state:

1. **Purpose**: Which claim or failure mode this visual verifies (e.g., *"Show temporal flickering of static 3DGS baseline under fast non-rigid motion"*).
2. **Exact Setup**: Dataset/scene (e.g., `DyNeRF / coffee_martini`, `HyperNeRF / broom`, `DAVIS`), timestamp range or camera trajectory, and baseline vs. proposed method.
3. **What to Look For**: The exact visual signature of failure or success (e.g., *"Ghosting around moving hand at t = 0.4–0.6s; floaters near occlusion boundary"*).
4. **Drop-in Slot**: Expected local filename under `assets/` (e.g., `assets/repro_failure_fast_motion.mp4`) so once the user reproduces it, dropping the file in immediately populates the slide.

## Common 4DV Intuition Patterns (for `[ANIMATED_CONCEPT]`)

Use clean, low-dimensional visual metaphors before scaling to full 4D:

- **3D → 4D Representation**:
  - Show a single 3D Gaussian $(\mu, \Sigma, \alpha, c)$ first, then animate how adding time $t$ either (a) deforms it via a warp field $\Delta\mu(t), \Delta r(t), \Delta s(t)$, (b) extends it to a 4D covariance $\Sigma_{4D}$ sliced at $t = t_0$, or (c) queries a factored spacetime field (e.g., HexPlane / K-Planes).
- **Failure Modes to Animate Conceptually**:
  - **Monocular Depth-Motion Ambiguity**: Animate a 2D camera ray where an object moving away looks identical to an object shrinking — showing *why* single-view 4D is ill-posed without priors.
  - **Temporal Drift / Error Accumulation**: Animate frame-to-frame chaining $T_{0\to1} \circ T_{1\to2} \circ \dots$ vs. canonical-space anchoring, making error accumulation visually unmistakable.
  - **Disocclusion & Ghosting**: Animate a foreground object sliding across a background to show newly revealed pixels that had no previous observation.
  - **Spacetime Over-smoothing vs. Flickering**: Animate a 1D signal $x(t)$ sampled at noisy timestamps to show the bias-variance trade-off between high-frequency jitter and temporal blur.
- **Common 4DV Metrics to Visualize Before Tables**:
  - **PSNR / MSE**: Pixel intensity difference squared (sensitive to tiny 1-pixel spatial shifts even when sharp).
  - **SSIM / LPIPS**: Structural/perceptual patch similarity (why a slightly shifted sharp render scores better on LPIPS than a blurry render with higher PSNR).
  - **EPE / AJ / $\delta_{\text{avg}}$ (Point Tracking / Flow)**: Animated ground-truth vs. predicted 2D/3D trajectory vectors and threshold circles.
  - **Chamfer Distance / F-Score (Geometry)**: Nearest-neighbor bidirectional arrows between two point clouds.
  - **FPS / Training Time / VRAM**: Visual bar/clock comparison showing real-time (≥30 FPS) vs. offline rendering thresholds.

## Handling Raw Research Ideas (No Paper Yet)

When the user supplies a **research idea** instead of a published paper:
- Treat the proposed method's math and architecture as `[ANIMATED_CONCEPT]`.
- Mark every hypothesized failure of baselines and every expected improvement as `[NEEDS_REPRO]` with a concrete minimal validation experiment (toy scene or benchmark subset) so the deck doubles as both a **pitch deck** and an **experiment checklist**.
