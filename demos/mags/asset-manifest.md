# Asset Manifest — MaGS (ICCV 2025 Highlight, arXiv:2406.01593v2)

- **Paper**: *MaGS: Reconstructing and Simulating Dynamic 3D Objects with Mesh-adsorbed Gaussian Splatting* (Shaojie Ma, Yawei Luo, Wei Yang, Yi Yang — ICCV 2025 Highlight)
- **Tags**: `重建 + 物理仿真统一` · `软结构约束（吸附而非死绑）` · `单目动态 4DV` · `Mesh-3DGS 混合表示` · `逐场景优化`
- **Field Positioning**: Bridges flexible 4DGS reconstruction (Deformable-GS, 4D-GS, SC-GS, Grid4D) and structured mesh-based physical simulation (SuGaR, GaMeS, DG-Mesh, SplattingAvatar, DynaSurfGS).

| Slide | Act | Title | Asset Tag | Source / Reproduction Spec |
| :--- | :--- | :--- | :--- | :--- |
| S1 | Act 1 | 定位、标签与核心矛盾：重建要自由，仿真要结构 | `[ANIMATED_CONCEPT]` | Canvas animation: free 3DGS vs rigid mesh-anchored vs MaGS adsorbed roaming |
| S2 | Act 2 | 前人方法为何顾此失彼？（SC-GS 断裂 vs DG-Mesh 死绑 vs DynaSurfGS 断链） | `[PAPER_ASSET]` | `assets/scgs_fracture.png` vs `assets/mags_simu.png` (Paper Fig. compare_simu) + structured comparison |
| S3 | Act 3.1 | Mesh-adsorbed Gaussian & Gaussian Hover（逐元素公式拆解） | `[ANIMATED_CONCEPT]` | Interactive triangle facet $(v_{j_1}, v_{j_2}, v_{j_3})$, barycentric $w_i$, scale $l_j$, hover $w_{i_3} n_j l_j$ |
| S4 | Act 3.2 | 为什么抛弃时间戳 $t$？MPE-Net + RMD-Net + RGD-Net 协同机制 | `[ANIMATED_CONCEPT]` | Animated pipeline: coarse mesh handles $\mathcal{H},\mathcal{N} \to \text{MPE} \to \text{RMD} (\Delta \mathbf{v}) + \text{RGD} (\Delta \mathbf{w})$ |
| S5 | Act 3.3 | 最终形变高斯与可微渲染优化（完整参数更新方程） | `[ANIMATED_CONCEPT]` | Live interactive deformation showing $\Delta l_j, \Delta \mathbf{n}_j, \boldsymbol{\mu}'_i, \mathbf{s}'_i, \mathbf{q}'_i, \sigma'_i, \mathbf{c}'_i$ |
| S6 | Act 4.1 | 实验指标直觉：PSNR / LPIPS / CD / EMD 到底在测什么？ | `[ANIMATED_CONCEPT]` | Animated metric intuition: bidirectional Chamfer arrows vs 1-to-1 Earth Mover matching |
| S7 | Act 4.2 | 三大基准定量对比、DG-Mesh 定性图与消融拆解 | `[PAPER_ASSET]` | Tables: D-NeRF (44.06 dB), DG-Mesh (981 faces, 47.6 min), PeopleSnapshot (+2 dB), Ablations + `assets/duck_*.png` |
| S8 | Act 5 | 局限性（从作者自评发散）与待复现失效验证槽位 | `[NEEDS_REPRO]` | Repro slot for multi-object collision & sparse-viewpoint monocular TSDF failure (Sec. 6 Limitations) |
