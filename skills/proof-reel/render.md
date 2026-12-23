# Portable render procedure

Copy the contents of assets/starter into the new project's render directory. Work there. Use current Node LTS with npm, Google Chrome and FFmpeg with libx264 and libass. No studio server, repository, Python environment or API key is needed for picture. Run these commands in that copy.

```sh
npm install --no-audit --no-fund
node render.mjs 1 1 540
```

Inspect shot-1-540/000000.jpg. Expect a striped lighthouse against a blue skyline. If Chrome is missing, install Chromium through `npx playwright-core install chromium` and set BROWSER_CHANNEL to chromium in the process environment. WebGL2 must work. Check browser errors and shader output if black. Keep the pinned Three.js version because the shader edits depend on its include names.

Replace the demonstration in shots.js. Export an array of shot functions, one per camera setup, numbered from 1. Reuse set constructors and change blocking. Each receives T (Three), scene, camera, add(object,x,y,z), point(color,intensity,distance,x,y,z), glow(color,opacity,size,x,y,z), rand() and noise (GLSL). Z is up. Place the camera before calling lookAt. Use MeshStandardMaterial for ink shading, MeshBasicMaterial for unlit displays. Return an object with update(t) in local seconds and optional exposure, key, lit, vignette, rim (comma-separated RGB string), headline and caption. Use newline escapes for headline breaks. The two text fields burn static review text into the image. Remove review captions before final encoding. Keep a headline only on the intended opening shot.

Compute transforms from absolute t. Seed geometry once. Avoid accumulating deltas. For a three-second ease use u = clamp(t/3,0,1), then u*u*(3-2*u). Test start, peak action and end by temporarily offsetting t in update or rendering the short range. Restore offsets. Build a review sheet from numbered stills in story order. Inspect with overlays and at phone size.

Arguments are shot number, frame count, width. Width must be divisible by 18. Default 30 fps. A 3-second production shot and its silent encode follow.

```sh
node render.mjs 1 90 1080
ffmpeg -framerate 30 -i shot-1-1080/%06d.jpg -frames:v 90 -c:v libx264 -crf 16 -pix_fmt yuv420p s01.mp4
```

Round cumulative beat boundaries to frames, subtract adjacent boundaries for counts. Always cap the encoder at that count to exclude stale frames. Use fresh output names on revision. For speed, inspect one 540-wide still per setup first. Cache approved clips. Measure one representative motion shot before predicting runtime.

Create list.txt with one line per clip in order like `file 's01.mp4'`. Keep all clip specs equal. Author captions.ass at 1080×1920, bold white with dark outline, 2–4 words per group, active word in accent color. Position near x=510 y=1320, adjust per composition. Create one event per active word with the same group and updated color. Strip acting tags. Mix a quiet location bed and selective synchronized effects under the voice into mix.wav. Check intelligibility on a phone speaker. Match audio length to picture before muxing.

```sh
ffmpeg -f concat -safe 1 -i list.txt -i mix.wav -map 0:v -map 1:a -vf "ass=captions.ass" -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart reel.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames reel.mp4
ffmpeg -v error -i reel.mp4 -f null -
```

Watch the exported cut with sound and muted. Verify the first frame, every transition, camera extremes, subtitles against the actual take, pronunciation, final word and tail. Check for clipping, missing glyphs, black frames, repeats, audio drift and mismatched stream durations. Fix and recheck. Report only checks actually performed.
