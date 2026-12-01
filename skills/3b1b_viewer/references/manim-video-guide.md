# Optional Manim Video Workflow

Use this workflow when the user explicitly requests a rendered **MP4 video** (Manim Community Edition) instead of — or in addition to — the interactive HTML slide deck.

This workflow combines the session discipline of `manim-skill` with the production quality and iterative visual review principles of 3Blue1Brown-style mathematical filmmaking.

## Prerequisites

- `manim` (Manim Community Edition)
- `ffmpeg` and `ffprobe`
- LaTeX (`mactex-no-gui` or `texlive`) for `Tex` / `MathTex` (Computer Modern typography)
- Optional: local TTS (e.g., Kokoro) if voiceover narration is requested, or a user-supplied/agreed background music track for silent-with-music films.

## Session Layout

```text
SESSION_DIR = ${VIEWER_3B1B_HOME:-~/.3b1b_viewer}/<topic-slug>/
├── asset-manifest.md   # Same integrity manifest ([ANIMATED_CONCEPT] / [PAPER_ASSET] / [NEEDS_REPRO])
├── script.py           # One Manim Scene class per narrative beat
├── concat.txt          # Ordered scene list for ffmpeg concat
├── media/              # Manim render cache
└── video.mp4           # Final deliverable
```

## Scene Architecture

1. **One `Scene` class per logical beat**, named descriptively (`Act1_FailureMode`, `Act2_PriorBottleneck`, `Act3_EquationBreakdown`, `Act4_MetricIntuition`, `Act5_Synthesis`). This enables selective re-rendering during iteration.
2. **Two-Pass Resolution Strategy**:
   - **Draft / Iteration Pass**: `16:9` at `854×480`, `15 fps` — fast render for checking pacing, layout, overlaps, and transitions.
   - **Master Pass**: `16:9` at `1920×1080` (or `2560×1440` when requested), `60 fps`.
3. **Typography & Palette**:
   - Use `MathTex(...)` for formulas and `Tex(...)` for short on-screen titles/labels (Computer Modern throughout).
   - Lock semantic colors at the top of `script.py` as constants (`COLOR_INPUT`, `COLOR_TIME`, `COLOR_METHOD`, `COLOR_ERROR`, `COLOR_TARGET`) and reuse them consistently across all scenes.
   - Keep `t2c` (text-to-color) mappings consistent so each symbol keeps its color across `TransformMatchingTex` transitions.
4. **Embedding `[PAPER_ASSET]` and `[NEEDS_REPRO]`**:
   - Real paper figures/frames can be loaded via `ImageMobject(...)` (or composited with `ffmpeg` for real demo clips).
   - For `[NEEDS_REPRO]`, render a clean dark-framed placeholder card stating the exact scene/baseline to reproduce rather than faking results.

## Render → Inspect → Iterate Loop

Treat rendering as part of the thinking process:

1. **Render draft scenes**:
   ```bash
   manim script.py Act1_FailureMode Act2_PriorBottleneck ...
   ```
2. **Concatenate**:
   ```bash
   ffmpeg -y -f concat -safe 0 -i concat.txt -c copy -movflags +faststart video_draft.mp4
   ```
3. **Inspect actual frames & motion**:
   - Extract representative keyframes (`ffmpeg -y -ss <sec> -i video_draft.mp4 -vframes 1 frame.png`) and visually inspect them.
   - Check spacing, overlaps, clipping, label jitter, transitions, and phone-size readability.
   - Fix weak or confusing scenes — even if they took effort to write — and re-render only the affected `Scene` classes.
4. **Audio (Optional)**:
   - **Silent + Music**: Soft, cohesive instrumental loop with smooth crossfades and fade-out on the closing card.
   - **Narrated**: Generate TTS first, measure exact per-line durations, and align every `self.play(..., run_time=...)` + `self.wait(...)` to the measured duration.
5. **Final Master Export**:
   - Render at target master resolution/fps, mux audio if applicable, verify duration/streams with `ffprobe`, and inspect the final `video.mp4`.
