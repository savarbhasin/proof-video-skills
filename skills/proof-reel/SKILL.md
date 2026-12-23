---
name: proof-reel
description: Turn even a bare title, film, invention or real event into a researched vertical documentary short with clickbait hooks, a rewind and payoff, photographs, footage or original animation, approval previews, timed narration and an MP4. Use for short-form storytelling, movie lore and visual explainers.
---

Invoke a lighter, lower-cost research model first when the host permits delegation. Give it the title and the research brief below. Keep editorial decisions, verification and direction yourself. If delegation is unavailable, say so and run the same pass locally. Never claim a model ran if it didn't.

Work in a fresh topic folder under the user's chosen directory. Resolve bundled paths relative to this SKILL.md. Keep research.md, script.txt, beats.md, render/, previews/ and final/ together. Record approved wording, frame IDs, revisions and next pending decision in decisions.md. Resume from there. Respect a narrower request such as stills only. Never assume silence means approval.

## Full Send override

Only when explicitly selected at launch, replace the approval stops in steps 2 and 4 and the frame approval prerequisite in step 5 with internal review. Use Studio's assigned reel folder. Keep the initial hook verbatim as the opening of script.txt and any spoken override. Verify it first. If unsupported, report the conflict before spending. Never pitch alternatives, call present_hooks or present_frames, or wait for creative review. Record Full Send and the chosen line in decisions.md.

Run the same research, script, stills, motion test with sound, media research, locked-camera check and final QC privately. Fix issues and proceed through the selected narrator and Studio assembly tools to a validated local MP4 in one run. Respect tool permissions and existing take protections. Report the output and any limitations. Never publish automatically. Without explicit Full Send selection retain both review stops.

## 1 · Find the contradiction

Look for primary media alongside written evidence. See “Choose what the viewer sees and hears” in direction.md. The creative examples and rendering recipes are optional. Choose a treatment that fits the story.

Research brief for the scout

> Resolve the likely subject from the title. Find three stories a viewer could see happen. For each give the normal expectation, the thing that broke it, the causal steps and the strongest ending. Return primary sources where possible, direct links, dates, exact supporting passages or timecodes, conflicting accounts, pronunciation and tempting claims the evidence won't support. Look for an object we can build and change on camera. Stop once the best chain is supported.

Ask about ambiguity only if it materially changes the subject. Save findings to research.md before pitching. Open decisive sources yourself. Map each load-bearing claim to evidence and confidence. Check the hook and ending especially. Separate a creator's denial from proven intent, a preview from a finished film, an illustration from measured data. If sources are unavailable, label gaps and avoid presenting guesses as verified. Reuse this file throughout.

## 2 · Sell the first two seconds — STOP for hook approval

Pitch 3 genuinely different clickbaity hooks. Give each an ID, exact spoken line, short frame-zero headline, first visible action and one sentence revealing the real payoff to the user. Recommend one and explain why. Keep the strongest noun and the violation of expectation close together. A stranger scrolling muted should understand the puzzle. Cut greetings, title cards, “Did you know”, empty superlatives and vague promises. Withhold the reason, never a qualifier that changes the truth.

Try a challenge the viewer performs, an impossible consequence, or a human loss. Test every line against the source literally. “He never saw the finished film” survives evidence that he saw footage. “He saw only seconds” needs separate proof.

Ask which hook to use or revise. End the turn here. No full script, render or voice until the user chooses. A request for alternatives stays here.

## 3 · Write the way someone would tell a friend

Open script.txt with the approved words verbatim. Default to about 125–145 words for a minute, then time an actual read. One thought per breath. Use concrete verbs, contractions and clear antecedents. Read aloud. Cut anything that sounds like a press release. Keep performance directions sparse and separate from displayed text.

- Start at the most surprising moment. Give a small piece of proof immediately. Leave one precise question unanswered.
- Rewind in one sentence to the last moment when things still made sense. Introduce a name, date or technical term only when it explains the next choice.
- Move forward through decisions and consequences. For each pair of lines ask “why did that cause the next one?” If the only answer is “and then”, cut or bridge it. Alternate short hits with a longer explanation. Explain a mechanism through what moves, bends, breaks or changes.
- Return to the opening moment with the missing fact. Let the strongest evidence settle the question. End on the original object with a changed meaning. Drop the summary and generic call to action.

Example rhythm for a fictional demonstration — “This lighthouse went dark to save a ship. An hour earlier, the storm had knocked the tower sideways. Its beam now pointed straight at the rocks. The keeper couldn't move the tower. So she killed the light. Out at sea, the captain finally saw the harbor beacon behind it.” Never present this invented example as history.

Write beats.md with provisional seconds, exact voice phrase, viewer question, subject action → reaction → result, camera start/end, media source and timing if relevant, sound and hit time and source ID per beat. Vary shots when information changes. Show the complete script alongside the next preview unless separate script review was requested.

## 4 · Direct the opening — STOP for visual approval

Consult direction.md and, for animation, render.md. Pick a recurring object and a palette. Build only 4–6 actual frames from the first 15–20 seconds, including the hook, rewind and first mechanism. Include a risky later effect as a test if needed. Use the production renderer. Inspect the images yourself and correct defects before review.

Unless the user requested stills only, also render a low-resolution 2–4 second motion test of the hook with scratch effects. Inspect it and share its path alongside the stills before calling present_frames. Keep the same approval gate.

Show numbered images or a contact sheet plus full-size paths, paired with narration and intended movement. Include the real headline and sample captions on review copies. Ask which to keep or redo and whether the script and look are approved. Stop before paid voice, remaining shots or final rendering. Revise only rejected work and show it again. If motion review is requested, make a short silent or scratch opening and wait for approval.

## 5 · Lock time and finish

If Studio MCP production tools are available, use the saved narrator selected at reel creation. Skip auditions. After the Studio frame approval, call generate_voice with the approved script.txt in the active reel. Check for stale say.txt overrides first. The call may use paid synthesis, transcription and a retry. Never bypass a refusal or an existing-take warning. Choose your own edit. Studio shortcuts are optional. preview_reel returns a contact sheet path and sample times. assemble_reel joins ordered, equal-size picture clips. With finish=true it also mixes the saved narration and supplied tracks to picture length, optionally generates captions and validates the export. Clip audio is excluded unless supplied as tracks. For custom work, generate_captions, mix_audio (optional picture for exact length), render_video and validate_video work separately. Voice is already included in mix_audio. Use reel-relative paths. Inspect drift and decoded playback. If these tools are absent, follow the local procedure below.

Use an authorized voice recording or available TTS. Confirm any unapproved spend or voice use first. Keep a pronunciation list and a clean caption transcript. Record a continuous take for cadence. Listen through, check names, numbers, omissions and unwanted spoken tags. Align actual word times using provider timestamps or local forced alignment. Retain display spellings. If voice is unavailable deliver the silent animatic and timed script, clearly identify what remains.

Retiming comes before expensive frames. Set each action to its spoken trigger. Lead the eye a few frames before the word, land the change on it and hold so it registers. For animated actions, sample start, contact and end with camera frozen and graphics hidden. If the story change disappears, reblock before rendering. Exempt intentional reading holds. Render an inexpensive full pass, inspect transitions, then render changed shots at delivery resolution. Follow render.md for assembly and QC. Deliver MP4, script, sources, captions, reproducible project and a short proposed title and description. State measured specs and any unverified points. Publishing requires explicit authorization.
