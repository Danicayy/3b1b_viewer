# 3b1b_viewer

**Turn research papers and raw research ideas into 3Blue1Brown-style interactive animated HTML slide decks (or Manim videos).**

Works seamlessly across **Antigravity**, **OpenAI Codex**, and **Claude Code** via the standard Agent Skills format (`skills/3b1b_viewer/SKILL.md`).

---

## Highlights

- **Deep Research Narrative (5-Act Arc)**: Crisp Motivation & Prior Gaps → **55%+ depth on Proposed Method** (Open-Box Networks from Appendix, Two-Level Block + Atomic Formula Audit, Interactive Training Dynamics) → Metric Intuition & Benchmarks → Honest Limitations (Author Self-Critique + Expansion) + **Per-Act Original-Quote Summaries**.
- **Two-Level Formula Provenance Audit**: Never leaves helper functions ($f(\cdot)$) opaque — explicitly tags every symbol as `[解析·不训练]` / `[可学习]` / `[网络预测]` / `[外部输入]`, with rigorous KaTeX rendering (`\mathbf`, `\boldsymbol`, `auto-render` everywhere).
- **Interactive 3D / 4D Canvas Engine**: Zero-dependency 3D orbitable rendering (`PaperDeck.createOrbit3D`), interactive training-iteration sliders, and one-click **3b1b Dark / Academic Light** theme toggle (`D`).
- **Empirical Integrity First**: Strictly separates `[ANIMATED_CONCEPT]`, `[PAPER_ASSET]`, and `[NEEDS_REPRO]` slots — never fabricates fake experimental renders.
- **Token-Efficient by Design**: Static `deck-engine.css` + `deck-engine.js` copied via `cp` (zero boilerplate regeneration) and direct delivery without expensive automated browser QA loops.

---

## Included Live Demos

- **MaGS (ICCV 2025 Highlight)**: `demos/mags/deck.html`
- **ToCo-Mesh (arXiv:2609.29529)**: `demos/toco-mesh/deck.html`

Open locally via:
```bash
python3 -m http.server 8765 --directory demos/mags
```

---

## Installation

```bash
git clone https://github.com/Danicayy/3b1b_viewer.git
cd 3b1b_viewer

# Shared Agent Skills path (works for both Antigravity and Codex)
mkdir -p ~/.agents/skills
ln -s "$PWD/skills/3b1b_viewer" ~/.agents/skills/3b1b_viewer

# Optional: agent-specific paths if needed
# ln -s "$PWD/skills/3b1b_viewer" ~/.codex/skills/3b1b_viewer
# ln -s "$PWD/skills/3b1b_viewer" ~/.claude/skills/3b1b_viewer
```

---

## Usage Examples

- *"Use `3b1b_viewer` to turn this 4DV paper PDF into an interactive animated HTML slide deck."*
- *"Here is my new research idea [notes]. Use `3b1b_viewer` to explain the motivation, prior bottlenecks, formula provenance, training dynamics, and list every `[NEEDS_REPRO]` experiment I need to run."*
- *"Use `3b1b_viewer` in Manim video mode to render a 1080p60 explainer for Section 3."*

### Keyboard Shortcuts in Generated Decks

- `→` / `Space` / Scroll: Next beat / slide
- `←`: Previous beat / slide
- `R`: Replay current slide animation
- `D`: Toggle **3b1b Dark** / **Academic Light** theme
- `T` / `N`: Capture `[Slide X · Beat Y]` feedback notes & copy back to your agent

---

## Repository Structure

```text
3b1b_viewer/
├── README.md
├── LICENSE
├── demos/
│   ├── mags/           # MaGS (ICCV 2025 Highlight) interactive deck
│   └── toco-mesh/      # ToCo-Mesh (arXiv:2609.29529) interactive deck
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
