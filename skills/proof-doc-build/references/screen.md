# What to show, and how

## The look
- Invent one idea per film, wide enough to hold many different places and events, and let it change with the story. A world is a good idea; a single effect is not (see "Don't repeat the trick" in SKILL.md). In the Marvel film, the universe was one house of lit rooms: movies were rooms, flops went dark, an ending was the lights going out.
- Mostly our own pictures, with real clips dropped in. Not footage from end to end; the user called that "documentary too far".
- Finished three.js scenes with real light, depth and materials. Avoid flat cards sliding about.

## Choosing what fills a moment

| The line is about | Show |
|---|---|
| Someone's own words, and footage exists | The real clip. It beats a narrator reading the quote. |
| The opening | A real clip, full screen, if there is a strong one. |
| A film moment the audience remembers | The **crowd reacting** to it, rather than the scene itself. |
| A recording with a poor or missing face | An audio visual, no face. In the Marvel film a wall of rooms lit up with the voice. |
| A named film | Its **real poster**, inside the scene: on a wall, in a cinema frame. |
| A named person or character | Them, at that word. Use their photo, cover art or a drawn figure, placed somewhere that makes sense. |
| A quote from an article or letter | The page, whole and readable, with the words highlighted as they are spoken. |
| An idea, a cause, a number | Our own 3D: something that happens, not a label. |

Photos: two to four moments in a film where a real face changes how it feels, each staged differently (for example the camera moving past framed pictures in the dark). Photos pinned to a board, again and again, were rejected.

## Mistakes the user caught
- A label floating on an object ("Iron Man" over a room). Hang the real poster there.
- Words on a cinema screen. They look like a film's title. Show the action instead.
- Made-up posters. Use official art or the official logo.
- A date or phrase dropped in for no reason ("in 2008"). If it adds nothing, leave it out. Don't repeat a date.
- A number appearing after the narrator says it. It must land on the word or just before.
- Opening on the title. Open on the hook; the title comes when the story reaches it.
- Zooming into a page so it can't be read. Keep it whole.
- Highlighting who said it ("told the Wall Street Journal"). Highlight what matters ("superb").
- A held-up poster that is soft, because the focus stayed on the background. Move the focus to it as it arrives and clear whatever is behind.

Never build a fake newspaper page or fake screenshot. Use the real page with private details covered.

## Text on screen
- Top left only. A name is about 38 px and a title about 50 px on a 1920-wide frame. A clean font, no line or bar beside it.
- Name a person once. Give a place or date only when the story moves there.
- No text at the bottom.

## Real clips
Approved look for the Marvel film (`look.py`): the clip hangs inside the film's world with rounded edges, a slow push in, soft haze, light grain, slightly lower contrast, and sound as if from a small speaker with the words kept clear. For a new film keep the treatment but hang it in that film's own world, and show a sample first.

Exceptions the user asked for: the **first clip is full screen**, and the **audience reaction is left untouched**.

- Every clip gets a small credit box, top right inside the picture: `Clip: Age of Ultron (2015), Marvel Studios`.
- Keep each clip to the one thing it proves, usually 3 to 9 s.
- Keep its proportions. Remove black bars baked into the file.
- The clip's sound is never under the narrator. Either it speaks, or it is silent under the narration.
- Space around it: see the gap table in SKILL.md.

These clips are used as commentary without permission from their owners. The user knows and accepts this. Say it once at delivery, and never claim they are cleared.

## Sound
- Narrator: Hank, settings in `series/movie-lore/theme.json`.
- One music track for the whole film, looped with a long crossfade, at one level. Lower it under clips and bring it back gradually.
- Real CC0 sounds only, tied to something visible. No whooshes. A real highlighter stroke for each highlighted line.
- Place an effect by its loudest moment (`tools/sfx_hit.py`), not by the start of the file.

## Ending
Return to the opening image with a new meaning, then a short subscribe line. Keep it to about 15 s or less.
