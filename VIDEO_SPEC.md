# Video spec: Boost X Daily 20261210

Output: `video/boost-x-daily-20261210.mp4`, attached to Post 1 only.
Canvas 1080x1920 (9:16), 30 fps, 18.5 seconds total, H.264, yuv420p,
silent AAC track so X accepts it cleanly. No AI regeneration. Every
visual is an original pool photo or plain ffmpeg graphics. Headless
Chrome cannot start on this VM, so this is a photo plus text ffmpeg
composite, not a screenshot.

## Structure

Four beats of 4 seconds each (0 to 16s), one per pool post, newest
first, then the referral end card over the blurred final frame from
16.0s to 18.5s.

Each beat: dark background `#191419`, the post photo filling the top
1080x1020 with a slow zoom, a `BOOSTED` label chip, the account line
`@makefunai`, and the original post text below in white. A footer line
runs through beats 1 to 4 stating the stakes and the invite.

Beat content, photo and original text:

1. 0.0 to 4.0s. Photo `https://pbs.twimg.com/media/HZH9vjxXYAAsKG1.jpg?name=orig`
   Text: "MADE WITH AI: Eduardo Orellana (@joseoeo2) built Shelf-Made
   Tycoon with Claude Code (@claudeai). The cozy warehouse logistics
   game made $49,523 gross on Steam in its first two weeks, he said."
2. 4.0 to 8.0s. Photo `https://pbs.twimg.com/media/HZF_cVRWkAAnfJ4.jpg?name=orig`
   Text: "MADE WITH AI: Robby Houston (@robbyhouston), not a
   programmer, built Heyron with AI agents. It sells hosted AI agents
   for $49 a month. TrustMRR shows $327,837 in Stripe-verified
   all-time revenue."
3. 8.0 to 12.0s. Photo `https://pbs.twimg.com/media/HZFVpOvWgAA_9rX.jpg?name=orig`
   Text: "MADE WITH AI: Aaron Francis (@aarondfrancis) built Solo with
   AI coding agents and says he never opened an IDE for it. Solo, a
   desktop app for running coding agents, made almost $11K in sales by
   March 2026, he said."
4. 12.0 to 16.0s. Photo `https://pbs.twimg.com/media/HZEeFcBXoAAmuYQ.jpg?name=orig`
   Text: "MADE WITH AI: Daniel Yakobian built Cloud Media Shrinker
   with AI agents. The $9.99 Mac and iPhone app compresses iCloud
   Photos videos. On Reddit, he said it had $4,630 in sales in its
   first 29 days."

Footer on every beat, two lines:
`$100 pot. Top 50 share it.`
`Boost a post and join in.`

## End card (16.0 to 18.5s)

Official press pack card, used as is. Source manifest:
https://make.fun/press/manifest.json, asset
`makefun-card-9x16-transparent.webm`, composite rules at
https://make.fun/press/llms.txt. Director verified parameters: decode
with `-c:v libvpx-vp9` placed before `-i` so alpha survives; card
occupies the final 2.5 seconds; background blurs to 28px and drops to
0.35 saturation with a 0.8 second ease at the card start; referral
code `7f0qee22` typed in JetBrains Mono Bold, ink `#191419`, 9:16
field position CX=210, CY=1232, CW=5, CH=78, MID=1271, SIZE=62,
REST=1.433. Card sha256:
`286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1`.
If llms.txt says otherwise at render time, llms.txt wins.

## Render commands (director runs these)

Work from the entry repo root. Fetch assets first:

```sh
mkdir -p video/assets
curl -L -o video/assets/p1.jpg "https://pbs.twimg.com/media/HZH9vjxXYAAsKG1.jpg?name=orig"
curl -L -o video/assets/p2.jpg "https://pbs.twimg.com/media/HZF_cVRWkAAnfJ4.jpg?name=orig"
curl -L -o video/assets/p3.jpg "https://pbs.twimg.com/media/HZFVpOvWgAA_9rX.jpg?name=orig"
curl -L -o video/assets/p4.jpg "https://pbs.twimg.com/media/HZEeFcBXoAAmuYQ.jpg?name=orig"
# Download makefun-card-9x16-transparent.webm from the URL listed in
# https://make.fun/press/manifest.json, save as video/assets/card.webm,
# then verify: sha256sum video/assets/card.webm
# Expected: 286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1
```

Text files for drawtext (avoids escaping pain). Wrap by hand at about
34 characters per line:

```sh
cat > video/assets/t1.txt <<'EOF'
MADE WITH AI: Eduardo Orellana
(@joseoeo2) built Shelf-Made Tycoon
with Claude Code (@claudeai). The
cozy warehouse logistics game made
$49,523 gross on Steam in its first
two weeks, he said.
EOF
cat > video/assets/t2.txt <<'EOF'
MADE WITH AI: Robby Houston
(@robbyhouston), not a programmer,
built Heyron with AI agents. It
sells hosted AI agents for $49 a
month. TrustMRR shows $327,837 in
Stripe-verified all-time revenue.
EOF
cat > video/assets/t3.txt <<'EOF'
MADE WITH AI: Aaron Francis
(@aarondfrancis) built Solo with AI
coding agents and says he never
opened an IDE for it. Solo, a desktop
app for running coding agents, made
almost $11K in sales by March 2026,
he said.
EOF
cat > video/assets/t4.txt <<'EOF'
MADE WITH AI: Daniel Yakobian built
Cloud Media Shrinker with AI agents.
The $9.99 Mac and iPhone app
compresses iCloud Photos videos. On
Reddit, he said it had $4,630 in
sales in its first 29 days.
EOF
cat > video/assets/footer.txt <<'EOF'
$100 pot. Top 50 share it.
Boost a post and join in.
EOF
```

Pass 1, base video 18.5s. Each photo is scaled up, slow zoomed with
zoompan, cropped to the top band, and padded onto the dark canvas.
The last 2.5 seconds hold the beat 4 frame, blurred and desaturated,
ready for the card. Set FONT to a bold sans on the machine, and
MONO to JetBrains Mono Bold for pass 2.

```sh
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
ffmpeg -y \
  -loop 1 -t 4 -i video/assets/p1.jpg \
  -loop 1 -t 4 -i video/assets/p2.jpg \
  -loop 1 -t 4 -i video/assets/p3.jpg \
  -loop 1 -t 4 -i video/assets/p4.jpg \
  -filter_complex "\
[0:v]scale=2160:2040:force_original_aspect_ratio=increase,crop=2160:2040,zoompan=z='min(zoom+0.0008,1.10)':d=120:s=1080x1020:fps=30,pad=1080:1920:0:0:color=0x191419,drawbox=x=48:y=1052:w=250:h=64:color=0xE8FF47:t=fill,drawtext=fontfile=$FONT:text='BOOSTED':x=72:y=1068:fontsize=38:fontcolor=0x191419,drawtext=fontfile=$FONT:text='@makefunai':x=48:y=1152:fontsize=40:fontcolor=0xE8FF47,drawtext=fontfile=$FONT:textfile=video/assets/t1.txt:x=48:y=1224:fontsize=44:line_spacing=14:fontcolor=white,drawtext=fontfile=$FONT:textfile=video/assets/footer.txt:x=48:y=1720:fontsize=46:line_spacing=12:fontcolor=0xE8FF47,setsar=1[v0]; \
[1:v]scale=2160:2040:force_original_aspect_ratio=increase,crop=2160:2040,zoompan=z='min(zoom+0.0008,1.10)':d=120:s=1080x1020:fps=30,pad=1080:1920:0:0:color=0x191419,drawbox=x=48:y=1052:w=250:h=64:color=0xE8FF47:t=fill,drawtext=fontfile=$FONT:text='BOOSTED':x=72:y=1068:fontsize=38:fontcolor=0x191419,drawtext=fontfile=$FONT:text='@makefunai':x=48:y=1152:fontsize=40:fontcolor=0xE8FF47,drawtext=fontfile=$FONT:textfile=video/assets/t2.txt:x=48:y=1224:fontsize=44:line_spacing=14:fontcolor=white,drawtext=fontfile=$FONT:textfile=video/assets/footer.txt:x=48:y=1720:fontsize=46:line_spacing=12:fontcolor=0xE8FF47,setsar=1[v1]; \
[2:v]scale=2160:2040:force_original_aspect_ratio=increase,crop=2160:2040,zoompan=z='min(zoom+0.0008,1.10)':d=120:s=1080x1020:fps=30,pad=1080:1920:0:0:color=0x191419,drawbox=x=48:y=1052:w=250:h=64:color=0xE8FF47:t=fill,drawtext=fontfile=$FONT:text='BOOSTED':x=72:y=1068:fontsize=38:fontcolor=0x191419,drawtext=fontfile=$FONT:text='@makefunai':x=48:y=1152:fontsize=40:fontcolor=0xE8FF47,drawtext=fontfile=$FONT:textfile=video/assets/t3.txt:x=48:y=1224:fontsize=44:line_spacing=14:fontcolor=white,drawtext=fontfile=$FONT:textfile=video/assets/footer.txt:x=48:y=1720:fontsize=46:line_spacing=12:fontcolor=0xE8FF47,setsar=1[v2]; \
[3:v]scale=2160:2040:force_original_aspect_ratio=increase,crop=2160:2040,zoompan=z='min(zoom+0.0008,1.10)':d=120:s=1080x1020:fps=30,pad=1080:1920:0:0:color=0x191419,drawbox=x=48:y=1052:w=250:h=64:color=0xE8FF47:t=fill,drawtext=fontfile=$FONT:text='BOOSTED':x=72:y=1068:fontsize=38:fontcolor=0x191419,drawtext=fontfile=$FONT:text='@makefunai':x=48:y=1152:fontsize=40:fontcolor=0xE8FF47,drawtext=fontfile=$FONT:textfile=video/assets/t4.txt:x=48:y=1224:fontsize=44:line_spacing=14:fontcolor=white,drawtext=fontfile=$FONT:textfile=video/assets/footer.txt:x=48:y=1720:fontsize=46:line_spacing=12:fontcolor=0xE8FF47,setsar=1,split[a][b]; \
[b]trim=start_frame=119:end_frame=120,setpts=PTS-STARTPTS,loop=loop=74:size=1:start=0,fps=30,gblur=sigma=28,hue=s=0.35,trim=duration=2.5,setpts=PTS-STARTPTS[v4]; \
[a][v4]concat=n=2:v=1:a=0[v3]; \
[v0][v1][v2][v3]concat=n=4:v=1:a=0,format=yuv420p[out]" \
  -map "[out]" -r 30 -c:v libx264 -preset medium -crf 19 \
  video/assets/base.mp4
```

Note on the blur ease: the held frame above is fully blurred from
16.0s. For the 0.8 second ease, crossfade the first 0.8s of the hold
against the unblurred held frame with `xfade=transition=fade:duration=0.8:offset=0`
between an unblurred hold and the blurred hold before the concat. The
flat version is acceptable if xfade fights the concat; check the frame
at 16.4s either way.

Pass 2, overlay the card and type the referral code. The card input
keeps `-c:v libvpx-vp9` before `-i` for alpha. Card is delayed to
16.0s. Referral characters appear one by one from 16.6s, each step
0.12s, full code resting from about 17.6s to the end, at x=210,
y=1232, size 62, ink `#191419`, JetBrains Mono Bold. Adjust MONO to
the installed JetBrains Mono Bold path.

```sh
MONO=/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf
ffmpeg -y \
  -i video/assets/base.mp4 \
  -c:v libvpx-vp9 -i video/assets/card.webm \
  -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=48000 \
  -filter_complex "\
[1:v]scale=1080:1920,format=rgba,setpts=PTS+16/TB[card]; \
[0:v][card]overlay=0:0:eof_action=pass, \
drawtext=fontfile=$MONO:text='7':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,16.60)', \
drawtext=fontfile=$MONO:text='7f':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,16.72)', \
drawtext=fontfile=$MONO:text='7f0':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,16.84)', \
drawtext=fontfile=$MONO:text='7f0q':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,16.96)', \
drawtext=fontfile=$MONO:text='7f0qe':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,17.08)', \
drawtext=fontfile=$MONO:text='7f0qee':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,17.20)', \
drawtext=fontfile=$MONO:text='7f0qee2':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,17.32)', \
drawtext=fontfile=$MONO:text='7f0qee22':x=210:y=1232:fontsize=62:fontcolor=0x191419:enable='gte(t,17.44)', \
format=yuv420p[out]" \
  -map "[out]" -map 2:a -t 18.5 -r 30 \
  -c:v libx264 -preset medium -crf 19 -c:a aac -b:a 96k -shortest \
  -movflags +faststart video/boost-x-daily-20261210.mp4
```

Typing note: stacked drawtext layers each draw the growing prefix, so
later layers paint over earlier ones at the same spot. That reads as
typing. If the card field geometry in llms.txt differs from CX=210,
CY=1232, SIZE=62 at render time, follow llms.txt.

## Frame checks for the director

Extract and eyeball frames at these times before handoff:

```sh
for t in 1 5 9 13 16.4 17.0 18.2; do
  ffmpeg -y -ss $t -i video/boost-x-daily-20261210.mp4 -frames:v 1 video/assets/frame-$t.png
done
ffprobe -v error -show_entries format=duration -show_entries stream=width,height,codec_name,r_frame_rate -of default=noprint_wrappers=1 video/boost-x-daily-20261210.mp4
```

Check each frame personally:

- 1s, 5s, 9s, 13s: correct photo per beat, photo not stretched,
  BOOSTED chip legible, @makefunai line present, original post text
  fully inside the canvas with nothing cut off at the right edge,
  footer stakes line readable and clear of the bottom edge.
- Zoom is gentle, no jitter, no black bars inside the photo band.
- 16.4s: background blurred and desaturated, card fading or settled
  in, no hard cut artifacts.
- 17.0s: referral code partly typed inside the card field, ink dark
  on the card, characters aligned to the field.
- 18.2s: full code `7f0qee22` resting in the field, card complete,
  nothing clipped.
- Duration about 18.5s, 1080x1920, 30 fps, audio stream present.
