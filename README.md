<div align="center">

# 3b1b_viewer

**Turn research papers and raw research ideas into 3Blue1Brown-style interactive animated HTML slide decks (or Manim videos).**

[English](README.md) | [简体中文](README_ZH.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-Antigravity%20%7C%20Codex%20%7C%20Claude%20Code-2ec4b6.svg)](#installation)

</div>

---

## Live Interactive Demo

Try the generated interactive 3b1b-style explainer for **GSPrior** (*CVPR 2026 — 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction*, arXiv:2603.19682):

- **Online Demo (GitHub Pages)**: https://danicayy.github.io/3b1b_viewer/demos/gsprior/deck.html
- **Local Preview**:
  ```bash
  git clone https://github.com/Danicayy/3b1b_viewer.git
  cd 3b1b_viewer
  python3 -m http.server 8765 --directory demos/gsprior
  # Open http://localhost:8765/deck.html
  ```
- Also included: **MaGS** (`demos/mags/deck.html`, ICCV 2025 Highlight) & **ToCo-Mesh** (`demos/toco-mesh/deck.html`, arXiv:2609.29529)

> **Tip**: Drag any 3D Canvas (e.g., Slide 1, Slide 4 TSDF 3D Correspondence, Slide 5 Trilinear Interpolation) to orbit in 360°, step through the **End-to-End 3-Gaussian Case Study** (Slide 9), press **`F`** to collapse/expand the formula panel for full-screen visuals, and press **`D`** to switch between **3b1b Dark** and **Academic Light** themes!

---

## Why `3b1b_viewer`?

Reading a dense 3D/4D Vision or ML paper — or pitching a new research idea — often stalls because equations sit static on slides while the *intuition* stays hidden: *what broke in prior work? Is this function trained or closed-form geometry? What is actually being updated by gradients?*

`3b1b_viewer` is a cross-platform **Agent Skill** that teaches your coding agent (**Antigravity**, **OpenAI Codex**, **Claude Code**) to produce deep, intuitive, visually animated research explainers:

1. **Pre-Flight Deep Read & Field Positioning**: Reads the full paper (including Appendix & Limitations) and searches its literature positioning before designing a single slide.
2. **5-Act Narrative with Per-Act Original-Quote Summaries**:
   - **Act 1–2 (Crisp)**: Taxonomy Tags + Motivation + concrete prior-work failures.
   - **Act 3 (55%+ Depth Budget)**: Open-box network architectures from Appendix, **Two-Level Formula Audit** (Block-Level `\underbrace` + Atomic-Level provenance tags: `[Analytic · Not Trained]` / `[Learnable]` / `[Network Predicted]` / `[External Input]`), and **Interactive Training Dynamics** (`Iter 0 → Converged`).
   - **Act 4**: Animated metric intuition (CD / EMD / 3D-TS / PSNR / LPIPS) + verified tables & ablations.
   - **Act 5**: Candid critique starting from the authors' own Limitations, then expanding outward.
3. **Interactive 3D / 4D Canvas + Rigorous KaTeX**: Zero-dependency 3D orbitable rendering (`PaperDeck.createOrbit3D`), full KaTeX `auto-render` (`\mathbf`, `\boldsymbol`), and one-click **3b1b Dark / Academic Light** switching (`D`).
4. **Empirical Integrity First**: Strictly tags every visual as `[ANIMATED_CONCEPT]`, `[PAPER_ASSET]`, or `[NEEDS_REPRO]` — never fabricates fake experimental renders.
5. **Token-Efficient by Design**: Static `deck-engine.css` & `deck-engine.js` copied via `cp` (zero boilerplate token waste) and direct delivery without expensive automated browser QA loops.

---

## Installation

Works across **Antigravity**, **OpenAI Codex**, and **Claude Code**:

```bash
git clone https://github.com/Danicayy/3b1b_viewer.git
cd 3b1b_viewer

# Shared Agent Skills path (Antigravity + Codex)
mkdir -p ~/.agents/skills
ln -s "$PWD/skills/3b1b_viewer" ~/.agents/skills/3b1b_viewer

# Optional: agent-specific paths
ln -s "$PWD/skills/3b1b_viewer" ~/.codex/skills/3b1b_viewer    # Codex
# ln -s "$PWD/skills/3b1b_viewer" ~/.claude/skills/3b1b_viewer # Claude Code
```

---

## Usage

Prompt your agent with any paper title, arXiv link, PDF, or research idea:

- *"Use `3b1b_viewer` to turn `MaGS: Mesh-adsorbed Gaussian Splatting` into an interactive animated HTML slide deck."*
- *"Here is my new 4DV research idea [notes]. Use `3b1b_viewer` to explain the motivation, prior bottlenecks, formula provenance, training dynamics, and list every `[NEEDS_REPRO]` experiment."*
- *"Use `3b1b_viewer` in Manim video mode to render a 1080p60 explainer for Section 3."*

### Keyboard Shortcuts in Generated Decks

| Key | Action |
| :--- | :--- |
| `→` / `Space` / Scroll | Next animation beat or slide |
| `←` | Previous beat or slide |
| `R` | Replay current slide animation |
| `D` | Toggle **3b1b Dark** / **Academic Light** theme |
| `T` / `N` | Capture `[Slide X · Beat Y]` feedback notes & copy back to your agent |

---

## Repository Structure

```text
3b1b_viewer/
├── README.md                 # English documentation
├── README_ZH.md              # 简体中文文档
├── index.html                # GitHub Pages landing redirect to live MaGS demo
├── LICENSE                   # MIT License
├── demos/
│   ├── mags/                 # MaGS (ICCV 2025 Highlight) live interactive HTML deck
│   └── toco-mesh/            # ToCo-Mesh (arXiv:2609.29529) live interactive HTML deck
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

MIT License — see [LICENSE](LICENSE).
