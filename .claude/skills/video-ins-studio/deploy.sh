#!/usr/bin/env bash
# /video-ins-studio: put a finished kit video into the Story Studio (public repo) and push both repos.
# usage: deploy.sh <NN_video> <vX> <voiceDir> [vorschau_png]
set -e
V="$1"; X="$2"; VO="$3"; PREV="$4"; KIT=/home/user/ask-kit/code; ST=/home/user/story-studio/System/$X
[ -n "$V" ] && [ -n "$X" ] && [ -n "$VO" ] || { echo "usage: deploy.sh <NN_video> <vX> <voiceDir> [vorschau.png]"; exit 1; }
cd "$KIT" && VIDEO="$V" timeout 600 npx tsx --tsconfig "src/videos/$V/tsconfig.json" src/engine/check/gates.ts 2>&1 | grep -E "^GATES" | tee /dev/stderr | grep -q "PASS" || { echo "GATES nicht PASS - abgebrochen"; exit 1; }
FR=$(grep -oE "OLD_TOTAL = [0-9]+" "src/videos/$V/timeline.ts" | grep -oE "[0-9]+")
mkdir -p "$ST"; rm -rf "${ST:?}/story"; cp -r "src/videos/$V" "$ST/story"
printf '{ "video": "%s", "voice": "%s", "fps": 30 }\n' "$V" "$VO" > "$ST/remotion.json"
echo "KIT $FR 0" > "$ST/jobs.txt"
[ -f "$ST/voice.mp3" ] || cp "public/$VO/voice.mp3" "$ST/voice.mp3"
[ -n "$PREV" ] && ffmpeg -loglevel error -y -i "$PREV" -vf scale=540:-1 -q:v 3 "$ST/vorschau.jpg"
[ -f "$ST/video.json" ] || echo "WARNUNG: $ST/video.json fehlt (Titel/Caption/Hashtags fürs Studio)"
bash /home/user/ask-kit/tools/push_kit.sh "$V ins Studio ($X)" | tail -1
cd /home/user/story-studio && git add "System/$X" && git commit -qm "$X: $V ins Studio" && git push -q origin HEAD && git log --oneline -1
