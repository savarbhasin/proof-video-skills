---
name: proof-doc-build
description: Make a long-form YouTube documentary in this repo the way the user likes it, from topic to finished MP4, thumbnail and upload text. Start here for any new 8 to 15 minute film or for changes to one. Covers the order of work and approval points, what to show at each word, when to use a real clip, how much silence to leave around clips, on-screen text, sound, rendering and final checks. Holds the user's own feedback from three films. Use alongside proof-doc-director, proof-doc-writer and proof-doc-audiovisual, which cover general craft. Excludes vertical shorts, use proof-reel.
---

# Build a documentary for this user

This is what three films taught us (The Camera That Didn't Exist, The Avengers Movie We Never Got, How Marvel Plans to End Its Own Universe). The three other `proof-doc-*` skills teach general craft. **Where they disagree with this one, this one wins**, because it comes from the user's own notes. What the user says in the chat beats both.

Read when you get there:
- [references/screen.md](references/screen.md) before planning any picture, clip or label.
- [references/pipeline.md](references/pipeline.md) before building, rendering or joining.
- [references/publish.md](references/publish.md) for thumbnail, title, description, upload.

## Order of work

Stop only at the points marked **show**. Don't ask questions you can settle with a sensible default.

1. **Research.** If the user asks for an agent, brief one Traycer agent to return facts with sources, real video links with exact in and out times, and photo links. Tell it to check and label its own claims. Then trust the report: check one or two quotes the film depends on, and send gaps back.
2. **Script.** Plain words, short sentences, one listener. Hank reads about 165 words a minute, so 8 to 10 minutes is 1,300 to 1,550 words once clips and gaps are taken out. Name the clips in the script, and write the line that makes each one necessary. **Show.**
3. **First 30 to 60 seconds, with voice.** One original visual idea with enough different places and events in it for the whole film. The opening effect alone is not that idea: before building, write down ten later scenes that don't use it. Don't open earlier films for style; reuse only their plumbing. **Show.** Don't build the rest before the user likes this.
4. **Shot list for the whole film,** timed to the recorded words, with the gaps below already in it. Give every shot three tags: place, how it arrives, what happens. Read the tags down the list and fix repeats before building (see "Don't repeat the trick").
5. **Clip look sample.** Two or three real clips treated the way they'll appear. **Show.**
6. **Low-res full film** (640 px wide, minutes to make). Run every check in step 8 on it, open it in QuickTime. **Show.** Expect two or three rounds of notes. Fix each note everywhere it applies, not just where it was spotted.
7. **Full render only after the user approves the low-res.** The user once had to stop a full render that started too early.
8. **Check, then deliver** (list at the end). Then thumbnail, title and upload text.

## Leave air around every clip

The user's biggest remaining complaint: *"we don't have enough gaps between narration and the clip."* In the Marvel film the narrator stopped 0.4 to 0.8 s before a clip spoke and came back 0.1 to 0.6 s after it. An ordinary pause between two sentences was 0.56 s. So clips felt squeezed in. The one return that felt right was the George Pérez recording, 1.1 s, which the user had asked for.

Start from these. They are proposals built on that complaint, so confirm them by ear in the first low-res and then update this table.

| Where | Silence between the voices |
|---|---|
| Narrator's last word → clip's first word | **0.8 to 1.2 s** |
| Clip's last word → narrator's next word | **1.2 to 1.8 s** |
| After a clip that lands hard (a death, a confession, a crowd erupting) | **2 to 3 s** |
| After a big reveal or question from the narrator | about 1 s |
| Between chapters | 1.5 to 2.5 s |

How to fill the gap, so it reads as a breath and not a mistake:
- **Going in:** the narrator finishes, our picture holds about 0.4 s, then cut to the clip. Its picture and room sound run for about half a second before anyone speaks.
- **Coming out:** keep the clip on screen 0.4 to 0.6 s after the last word (a look, a laugh, the crowd). Cut back to our picture and let it be seen for most of a second. Then the narrator speaks, with a new thought.
- The music carries through the gap. Never drop to a black screen or total silence between connected ideas.
- **Get spare footage.** Ask for at least 2 s before and after the words in every download. Clips trimmed to the word leave nothing to breathe with; that is how the last film ended up tight.
- **Pay for it in the script.** Ten spoken clips cost roughly 15 s more than a tight cut. Cut words, never the gaps.
- A silent clip playing under the narrator needs no gap, but let it start and end on a sentence break.

Measure, don't guess. This fails if any clip is too tight:
```
.venv/bin/python .claude/skills/proof-doc-build/scripts/gaps.py voice.wav clips.json
```
`voice.wav` is the narration alone on the film's clock. The header of the script gives the `clips.json` format. The join script must write both files.

## Don't repeat the trick

An effect that thrills in the opening bores by minute three. *The Avengers Movie We Never Got* built every object out of the same small pieces. The user loved it in the first 30 seconds, when the director and the date came out of the shadows. Then the film did it for all 137 of its own shots, about one every 4.6 s: things shattered, rebuilt, shattered again, mostly one object alone in the same dark purple room. The user's verdict: repetitive, and boring over time.

- **Spend the signature effect.** Use it freely in the opening, then at most 3 to 5 more times, only where the story turns, and with a new meaning or scale each time. The last one should be the biggest. (The count is a proposal; the principle is the user's.)
- **Most shots just begin.** A plain cut to a scene already under way is the default. No object needs an entrance.
- **Never the same arrival, exit or place twice in a row,** and no more than two shots in a row built as one object in an empty space.
- **Every chapter gets its own place, light and kind of action,** so a still from minute 2 can't be mistaken for one from minute 8. The film stays one film through its colours, materials and music, not through one trick.
- **Vary what happens:** a camera travelling through a place, objects doing something, a cause and its effect, a map or a comparison, a close detail, a real clip, a still moment.
- **A returning object must have changed.** The same title card or courtroom coming back unchanged is a repeat.
- This covers any habit, not only shattering: cards swinging up, lights switching on, slow push-ins.

## The rules that came up most

- **Imply events, don't act them out.** No made-up 3D people meeting, shaking hands, fighting or sitting in crowds. Let an object or a place carry it: a claw machine fighting over a logo, chairs turning their backs, a SOLD sign. Superhero toys are fine; real people appear only as real photos or clips.
- **Haze every real clip,** and check its last second: no new face or shot may flash in before the cut.
- **Labels and signs stay fully in frame,** at every moment of the camera move.
- **On documents only the highlight moves.** No pen or marker.
- **American places look American,** and hero objects sit on a clean, bright, designed background, never red-brown wood or black plastic.
- **A mystery stays dark.** Don't light the answer at the end of the intro.
- **Show the thing at the moment it is named.** "Supergirl dies, the Flash dies" needs both, on those words. Before building, go through the script noun by noun and write what is on screen for each.
- **Introduce a clip before it plays.** The viewer must know who is talking and why. If a clip needs explaining afterwards, cut it.
- **One idea hands over to the next.** Read the last line before and the first line after every cut. "You end about Crisis, then say nothing, and just show Marvel's teaser" was a real note.
- **Don't break a continuous scene.** One camera move stays one shot. No fade to black in the middle of a thought.
- **Nothing written at the bottom of the frame,** ever. Subtitles go there.
- **One piece of music at one level.** Changing tracks was one of the angriest notes.

## Final checks

Do these on the low-res, and again on the full film. Report what you did and did not check. You can't judge the sound balance by ear, so say so.

1. `gaps.py` passes.
2. Transcribe the joined film and compare it with the script. Look for repeated words, half words at cuts, and missing first words.
3. View one frame every 8 s on a single sheet, small. If neighbouring frames or whole rows look alike, or the same effect keeps coming back, fix that first.
4. View a frame every 3 s in order. For each: does it match the words, can it be understood without explanation, is anything written that shouldn't be?
5. View the key frames at full size: posters, faces, labels, credits. Check spelling and focus.
6. Frame count equals length × 24, no timing gaps, black only where planned.
7. Loudness about −14 LUFS, true peak below −0.9 dB.
8. Every clip has its credit box, and every photo and clip is in `CREDITS.md`.
9. Numbers in the script match the sources with the right scope ("biggest **US** opening", not "biggest in history").

## Leave it better

After each round, put a note that applies to every film into this skill, and one that applies only to this film into its `notes.md`. Replace an old rule rather than adding a second one that disagrees.
