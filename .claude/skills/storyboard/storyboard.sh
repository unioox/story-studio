#!/usr/bin/env bash
# /storyboard: render stills of a kit video and tile them into one sheet.
# usage: storyboard.sh <NN_video> [frames comma list | "auto"] [outdir]
set -e
V="$1"; FR="${2:-auto}"; KIT=/home/user/ask-kit/code
OUT="${3:-/tmp/claude-0/-home-user-story-studio/9cfbbad1-e715-5929-8ad7-5fcb6e9520c3/scratchpad/storyboard_$V}"
[ -n "$V" ] || { echo "usage: storyboard.sh <NN_video> [frames|auto] [outdir]"; exit 1; }
mkdir -p "$OUT"
if [ "$FR" = "auto" ]; then   # one frame 0.6 s into every shot + one in the middle of long shots
  FR=$(cd "$KIT" && python3 - "$V" <<'PY'
import re,sys,json
s=open(f'src/videos/{sys.argv[1]}/timeline.ts').read()
st=json.loads(re.search(r'SHOT_START: Record<string, number> = (\{.*?\});',s).group(1)); tot=int(re.search(r'OLD_TOTAL = (\d+)',s).group(1))
a=sorted(st.values())+[tot]; fr=[]
for x,y in zip(a[:-1],a[1:]):
    fr.append(min(y-1,x+18))
    if y-x>120: fr.append((x+y)//2)
print(','.join(map(str,fr)))
PY
)
fi
cd "$KIT" && VIDEO="$V" CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome node src/engine/tools/stills_local.mjs "$PWD" src/index.ts Video "$OUT" "$FR" > "$OUT/log.txt" 2>&1
cd /tmp && python3 -I - "$OUT" <<'PY'
import cv2,numpy as np,glob,sys
O=sys.argv[1]; fs=sorted(glob.glob(O+'/f*.png')); ims=[]
for f in fs:
    im=cv2.resize(cv2.imread(f),(180,320)); cv2.putText(im,f[-8:-4],(5,18),cv2.FONT_HERSHEY_SIMPLEX,0.55,(0,0,255),2); ims.append(im)
while len(ims)%9: ims.append(np.zeros_like(ims[0]))
cv2.imwrite(O+'/storyboard.jpg',np.vstack([np.hstack(ims[k:k+9]) for k in range(0,len(ims),9)]),[cv2.IMWRITE_JPEG_QUALITY,82])
print(O+'/storyboard.jpg', len(fs),'frames')
PY
