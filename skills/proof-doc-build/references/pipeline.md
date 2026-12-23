# Building it

## Files
`documentaries/<slug>/`: `research.md`, `story.md`, `script_src.py` (the one source for the words), `script.txt`, `clips.md`, and `scenes/film/` with `src/`, `audio/`, `clips/`, `assets/` (with `CREDITS.md`), `work/`, `notes.md`.

## Plumbing you can reuse
Copy from `documentaries/marvel-ends-its-universe/scenes/film/src/` and rewrite the picture. Take the machinery, not the rooms.

| File | Job |
|---|---|
| `voice.py`, `voice_lib.py`, `patch_voice.py` | Record a chapter with word times; re-record a single line |
| `shots.js` | Every shot: name, chapter, start, end, `h` (silent hold after it), `x` (dissolve) |
| `run.mjs` | Headless Chrome render. `node run.mjs still 1280 8 05c:3` for one frame, `node run.mjs all 640 2` for low-res, `node run.mjs 05c 2560 20` for one full shot |
| `render.sh` | Full render, two at a time |
| `look.py`, `titles.py` | Clip look, credit box, top-left names |
| `film.py [low]` | Joins picture, voice, clips, music and effects, and sets the loudness |

`film.py` holds this film's own times, ids and file names (`TITLES`, `SS`, `CRED`, `VBEG`, `VEND`, the effects list, the `open/` hook). Replace all of them.

three.js and Chrome control come from `reels/peigneur/webgl/node_modules`, so no new install. Run `film.py` with the repo's `.venv/bin/python`; the image scripts need a Python with Pillow (`python3` has it).

**Two things to add to `film.py` for a new film:**
1. A silent lead-in. `h` only adds silence *after* a shot, so after a clip the narrator started at once. Add a lead time before the voice, and render the shot's picture from that earlier moment.
2. Write the narration track (`vo`) to `work/voice.wav` and the clip placements to `work/clips.json` for `gaps.py`.

2560×1440, 24 fps. The full Marvel render took about 20 minutes, and low-res is much faster.

## Traps
- **Word times can be up to 0.6 s late.** Check each voice cut against the sound itself. Start before the first word, and stop before the next recorded word. Otherwise you hear "in comic books… in comic books" or lose the first word of a line.
- **Removed or re-recorded lines** leave old words in the audio file. Listen to, or transcribe, both sides of every edit.
- **Long renders** go in a Traycer shell under `caffeinate -i`. An ordinary background job dies with the session, and sleep kills a render.
- **After an interruption** count the frames of each shot and redo only the missing ones.
- **Changed one shot?** Render that shot, not the film. After a change to labels or anything shared, every shot needs it.
- **ffmpeg can hang waiting for input.** Use `-nostdin` or `</dev/null`.
- **Contact sheets:** use `select='not(mod(n\,72))'`. The `fps` filter restarts at joins and skips parts.
- **Disk is nearly full.** Check `df -h /` before a full render; a finished film is about 2.5 GB plus its shots. List exact file names and wait for a yes before deleting anything.
- Don't start a third renderer beside two; it slows all of them.
- Never print the keys in `.env`.

## Downloads
If the user asks for an agent to fetch clips, give it links, times, and "keep 2 s spare on each side". It checks its own work. If a clip is missing, put a marked card in its place and keep going.
