---
name: storyboard
description: Render a storyboard (stills of every shot tiled into one sheet) of a Kevin-Huss kit video, check it, and send it to the user. Use when the user asks for a storyboard, Standbilder, "zeig mal", or after changing a video's camera / set.
---
# /storyboard <NN_video> [frames]
1. Run `bash .claude/skills/storyboard/storyboard.sh <NN_video> [f1,f2,...|auto]` (auto = one frame per shot + middles of long shots; ~15 s per frame, so use `run_in_background` for more than ~35 frames).
2. Read `<outdir>/storyboard.jpg` and check it with the storyboard-reviewer rules (agent `.claude/agents/storyboard-reviewer.md`): face visible, nothing in front of the lens, camera low + wide, bright, subject not cut off, no empty shots.
3. Fix what is clearly broken first (takes.ts / set.tsx, then gates), re-render only those frames.
4. Send the sheet with SendUserFile and say honestly what is still wrong.
