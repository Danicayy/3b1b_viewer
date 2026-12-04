<div align="center">

# 3b1b_viewer

**把研究论文或完整科研 Idea 一键转化为 3Blue1Brown 风格的交互式动画 HTML 课件（或 Manim 视频）。**

[English](README.md) | [简体中文](README_ZH.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-Antigravity%20%7C%20Codex%20%7C%20Claude%20Code-2ec4b6.svg)](#安装方式)

</div>

---

## 在线交互式 Demo 演示

以 **GSPrior**（*CVPR 2026 — 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction*，arXiv:2603.19682）为例，直接体验按“第一性原理逻辑链”生成的 3b1b 交互式动画课件：

- **在线演示（GitHub Pages）**：https://danicayy.github.io/3b1b_viewer/demos/gsprior/deck.html
- **本地一键预览**：
  ```bash
  git clone https://github.com/Danicayy/3b1b_viewer.git
  cd 3b1b_viewer
  python3 -m http.server 8765 --directory demos/gsprior
  # 浏览器打开 http://localhost:8765/deck.html
  ```
- 仓库内同时附带其他完整示例：**MaGS**（`demos/mags/deck.html`，ICCV 2025 Highlight）与 **ToCo-Mesh**（`demos/toco-mesh/deck.html`，arXiv:2609.29529）。

> **交互提示**：在 Slide 1 / Slide 4（TSDF 3D 对应性模拟）/ Slide 5（1D→2D→3D 三线性插值）上可 **360° 拖拽旋转 3D 场景**并实时拖动体素深度滑块；在 **Slide 9** 追踪 3 个具体高斯从 Iter 0 跑到 30,000 步；按 **`F`** 一键收起/展开公式说明栏全屏看图；按 **`D`** 切换 **3b1b 深色 / 学术浅色**配色！

---

## 核心特性

1. **先精读 + 联网定位，拒绝无脑总结**：动笔前通读全文（含 Appendix 与 Limitations），结合领域时间线打上结构化 Tag（如 `重建 + 仿真`、`软结构约束`、`4DGS`）。
2. **五幕深度叙事 + 每幕原文总结**：
   - **Act 1–2（精炼直击）**：背景、前人方法典型失效案例与本文动机；
   - **Act 3（55%+ 深度预算）**：查阅附录开盒真实网络架构（层数/宽度/跳连），对核心公式做**两级审计**（`\underbrace` 分块含义 + 逐变量来源标注 `[解析·不训练]` / `[可学习]` / `[网络预测]` / `[外部输入]`），并用交互动画演示**训练动力学**（训什么、为什么训、Loss 怎么反传）；
   - **Act 4**：先用动画讲清测评指标（CD / EMD / 3D-TS / PSNR / LPIPS），再讲主表与消融；
   - **Act 5**：从作者自评 Limitations 出发做独立批判发散；
   - **每一幕结尾均附论文原文关键句总结**。
3. **3D/4D 交互画布 + 严谨 KaTeX 数学排版**：内置零依赖 3D 透视旋转引擎（`PaperDeck.createOrbit3D`）、全页 KaTeX `auto-render`（严格区分 `\mathbf` 向量/矩阵与 `\boldsymbol` 希腊字母），支持一键切换深浅色主题。
4. **实验诚实性铁律（绝不编造画面）**：严格区分 `[ANIMATED_CONCEPT]`（数学直觉动画）、`[PAPER_ASSET]`（原论文/Demo 实图）与 `[NEEDS_REPRO]`（待复现失效验证槽位）。
5. **低 Token 消耗设计**：通用样式与交互引擎抽离为静态 `deck-engine.css` / `deck-engine.js`（`cp` 直接复用，零样板 Token 浪费），默认直接生成交付、不跑昂贵的自动浏览器巡检。

---

## 安装方式

同时兼容 **Antigravity**、**OpenAI Codex** 与 **Claude Code**：

```bash
git clone https://github.com/Danicayy/3b1b_viewer.git
cd 3b1b_viewer

# 通用 Agent Skills 路径（Antigravity + Codex 共用）
mkdir -p ~/.agents/skills
ln -s "$PWD/skills/3b1b_viewer" ~/.agents/skills/3b1b_viewer

# 可选：客户端专用路径
ln -s "$PWD/skills/3b1b_viewer" ~/.codex/skills/3b1b_viewer    # Codex
# ln -s "$PWD/skills/3b1b_viewer" ~/.claude/skills/3b1b_viewer # Claude Code
```

---

## 使用示例

直接把论文标题、arXiv 链接、PDF 或你的完整科研 idea 发给 Agent：

- *“用 `3b1b_viewer` 帮我精讲这篇 4DV 论文，生成交互式动画 HTML 课件。”*
- *“这是我的一个新 idea [笔记]，用 `3b1b_viewer` 拆解动机、前人痛点、逐元素公式来源、训练动力学，并列出所有 `[NEEDS_REPRO]` 待复现实验。”*
- *“用 `3b1b_viewer` 的 Manim 模式把 Section 3 渲染成 1080p60 视频。”*

### 课件快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `→` / `空格` / 滚轮 | 下一拍动画 / 下一页 |
| `←` | 上一拍 / 上一页 |
| `R` | 重播当前页动画 |
| `D` | 切换 **3b1b 深色 / 学术浅色**模式 |
| `T` / `N` | 捕获 `[Slide X · Beat Y]` 迭代反馈并复制发回 Agent |

---

## 仓库结构

```text
3b1b_viewer/
├── README.md                 # 英文说明文档
├── README_ZH.md              # 简体中文说明文档
├── index.html                # GitHub Pages 首页入口（直达 MaGS 交互 Demo）
├── LICENSE                   # MIT 开源协议
├── demos/
│   ├── mags/                 # MaGS (ICCV 2025 Highlight) 交互式 HTML 演示
│   └── toco-mesh/            # ToCo-Mesh (arXiv:2609.29529) 交互式 HTML 演示
└── skills/
    └── 3b1b_viewer/
        ├── SKILL.md
        ├── references/
        │   ├── narrative-and-pedagogy.md
        │   ├── 4dv-and-integrity.md
        │   ├── html-deck-guide.md
        │   └── manim-video-guide.md
        └── templates/
            ├── deck-engine.css
            ├── deck-engine.js
            └── deck-starter.html
```

## License

MIT License — 详见 [LICENSE](LICENSE)。
