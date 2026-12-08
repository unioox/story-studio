---
name: video-ins-studio
description: Put a finished Kevin-Huss kit video into the user's Story Studio (System/vX in the public story-studio repo) - gates must pass, story copied, remotion.json, jobs.txt "KIT <frames> 0", voice, preview image, then push the private kit and the public repo. Use when a video is done and should be rendered by the user.
disable-model-invocation: false
---
# /video-ins-studio <NN_video> <vX> <voiceDir> [vorschau.png]
1. Make sure `System/<vX>/video.json` (title, caption, hashtags, pin, post time) and `voice.mp3` exist (voice from `public/<voiceDir>/voice.mp3` is copied if missing).
2. Run `bash .claude/skills/video-ins-studio/deploy.sh <NN_video> <vX> <voiceDir> [/abs/path/still.png]` - it stops if the gates do not PASS.
3. The secret_guard hook checks the public push. Tell the user: video name, length, that it is ready to render in the Studio.
