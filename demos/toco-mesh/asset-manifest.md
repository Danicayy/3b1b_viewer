# Asset Manifest — ToCo-Mesh (arXiv:2609.29529v2, Sept 2026)

- **Paper**: *ToCo-Mesh: Topology-Consistent Dynamic Mesh Reconstruction via Adaptive Tessellation and Surface-Aligned 2DGS* (Chuanjin Fan, Wenjie Chang, Aibing Li, Bingzhou Wang, Wenfei Yang, Tianzhu Zhang)
- **Tags**: `动态网格重建` · `强拓扑一致性` · `自适应细分/合并 (Tessellation)` · `Surface-Aligned 2DGS` · `两阶段由粗到细优化` · `支持 UV 编辑与物理仿真`
- **Field Positioning**: Direct successor solving **MaGS**'s fixed-resolution coarse mesh bottleneck (`0.5K` vertices, high CD `1.719` on DG-Mesh / `4.97` on HuMMan) and **D-2DGS / DynaSurfGS**'s broken cross-frame correspondence, by decoupling canonical adaptive tessellation (Stage I) from normal-guided Surface-Aligned 2DGS inverse refinement (Stage II).

| Slide | Act | Title | Asset Tag | Source / Reproduction Spec |
| :--- | :--- | :--- | :--- | :--- |
| S1 | Act 1 | 标签、定位与核心两难：细粒度几何 vs 跨帧拓扑一致（直击 MaGS 痛点） | `[ANIMATED_CONCEPT]` | Canvas comparison: per-frame TSDF (flicker) vs MaGS (fixed coarse) vs ToCo-Mesh (canonical adaptive) |
| S2 | Act 3.1 | Stage I 双网格重心绑定（3D 可拖拽 + 两级公式来源审计） | `[ANIMATED_CONCEPT]` | Interactive 3D dual-mesh ($G_t$ coarse guide + $M_{\mathrm{temp}}$ refined template), $\mathbf{P}_v^t$ block+atomic audit |
| S3 | Act 3.2 | 误差驱动自适应分裂 & 合并（如何只在复杂区加密且严格保拓扑？） | `[ANIMATED_CONCEPT]` | Animated triangle split ($S_f$, $S_{\mathrm{split}}=\bar{l}_e/d_{\mathrm{opp}}^2$) & degenerate edge collapse ($\mathcal{D}_f < \tau_{\mathrm{degen}}$) |
| S4 | Act 3.3 | Stage II：为何用 Surface-Aligned 2DGS 替代 MaGS 的 3DGS？（3D 对比 + 反向法向监督） | `[PAPER_ASSET]` + `[ANIMATED_CONCEPT]` | Interactive 3D flat 2DGS surfel vs volumetric 3DGS + `assets/ablation_2dgs_3dgs.png` |
| S5 | Act 3.4 | 开盒三网络（Sec. A.1）：MPE-Net + RSGD-Net + NDMR-Net 架构与参数耦合 | `[ANIMATED_CONCEPT]` | Open-box 8-layer 256-width L4-skip MLP dataflow + decoupled $(\theta_{\mathrm{in}}, \theta_{\mathrm{rel}})$ equations |
| S6 | Act 3.5 | 两阶段训练全景：训什么？为什么拆两阶段？Loss 拆解 + 训练动力学动画 | `[ANIMATED_CONCEPT]` | Interactive Stage I (0–10k) → Stage II (10k–50k) training slider + Trainable vs Analytic table |
| S7 | Act 4.1 | 指标直觉：新增 3D-TS（3D 时间平滑度）+ CD / EMD 动画 | `[ANIMATED_CONCEPT]` | Animated 2nd-order finite difference $\lVert \mathbf{v}_i^{t+1} - 2\mathbf{v}_i^t + \mathbf{v}_i^{t-1} \rVert_2$ |
| S8 | Act 4.2 | 三大基准全面对比（DG-Mesh / HuMMan / D-NeRF）、消融与效率（72 FPS） | `[PAPER_ASSET]` | Tables 1–4 + `assets/exp_dgmesh.png` + honest trade-off vs MaGS PSNR |
| S9 | Act 5 | 局限性（从 Sec. 7 & E.2 自评 + 原文失败案例出发）与待复现槽位 | `[PAPER_ASSET]` + `[NEEDS_REPRO]` | `assets/failure_cases.png` (Jumpingjacks fingers) + `[NEEDS_REPRO]` slot for multi-object/fragmentation |
