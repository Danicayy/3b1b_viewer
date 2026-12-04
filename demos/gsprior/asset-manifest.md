# Visual Asset Manifest — GSPrior (arXiv:2603.19682v2, CVPR 2026)

- **Paper**: *3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction*
- **Authors**: Takeshi Noda, Yu-Shen Liu, Zhizhong Han (Tsinghua University & Wayne State University)
- **Tags**: `自约束` · `表面重建` · `多视角` · `逐场景优化` · `显式3DGS + 隐式TSDF`
- **Local Paper Source**: `paper/2603.19682.pdf` (17 pages incl. Supplementary Material)

| Slide | Act / User Q | Visual Beat | Evidence Tag | Source / Notes |
| :--- | :--- | :--- | :--- | :--- |
| Slide 1 | Act 1 · Q2 | Interactive 3D Orbit: Implicit NeRF MLP vs Explicit 3DGS floaters | `[ANIMATED_CONCEPT]` | Sec. 1–2, p. 1–2 |
| Slide 2 | Act 2 · Q4 | 4-Paradigm Prior Taxonomy (External / Neural SDF / 2D Multi-View / Self-Constrained TSDF) | `[ANIMATED_CONCEPT]` | Sec. 2 Related Work, p. 2–3 |
| Slide 3 | Act 3 · Q1, Q5a | Bootstrapping Loop ("Left/Right Foot" + RGB Ground Anchor) & Coarse-to-Fine Schedule ($\sigma^t: 1 \to 0.5 \to 0.25$) | `[ANIMATED_CONCEPT]` | Sec. 3.1, Fig. 1, Fig. 3, Supp. Sec. 1 |
| Slide 4 | Act 3 · Q3 | TSDF Voxelization, Projection ($d'_i - z_v$), Truncation Band $[-1,1]$, Multi-View Fusion | `[ANIMATED_CONCEPT]` | Sec. 3.1, Eq. 1–2, Fig. 2 |
| Slide 5 | Act 3 · Q6, Q7 | 3D Voxel Trilinear Interpolation (Eq. 12) + Finite-Diff Gradient (Eq. 4) + Direct Update (Eq. 5) vs Backprop Pulling | `[ANIMATED_CONCEPT]` | Sec. 3.2, Eq. 4–5, Supp. Eq. 12 |
| Slide 6 | Act 3 · Method | $L_{\mathrm{SCP}}$ Opacity Control ($\mathcal{N}_{\mathrm{on}}/\mathcal{N}_{\mathrm{off}}$, $\delta^t$ slider, $\varepsilon_j$ curve) + Outlier Removal | `[ANIMATED_CONCEPT]` | Sec. 3.2, Eq. 3, Fig. 2, Fig. 4, Fig. 13 |
| Slide 7 | Act 3 · Q8 | Interactive 5-Loss Inspector ($L_{\mathrm{RGB}}, L_{\mathrm{Depth}}, L_{\mathrm{NS}}, L_{\mathrm{NM}}, L_{\mathrm{SCP}}$) + 30k-Iter Training Dynamics | `[ANIMATED_CONCEPT]` | Sec. 3.3, Eq. 6–10, Supp. Eq. 11 |
| Slide 8 | Act 4 · Q5b | Interactive Metric Intuition (PSNR, MAE, SSIM, NCC) + Fig. 6 Rendering Error Map vs Fig. 4/7 3D Error + Tables 1/2/3/5 | `[ANIMATED_CONCEPT]` + `[PAPER_ASSET]` | Sec. 4–5, Tab. 1–5, Fig. 6, Supp. Eq. 13–15 |
| Slide 9 | Act 5 · Critique | Limitations, Hidden Assumptions (Reflective/Sparse/Unbounded) & Q1–Q8 Index | `[NEEDS_REPRO]` | Honest repro spec for failure modes not shown in paper |
