#!/usr/bin/env python3
"""Measure the silence around every real clip and fail if the film is too tight.

  .venv/bin/python gaps.py voice.wav clips.json [--before 0.8] [--after 1.2]

voice.wav   narration only (no music, no clips), on the film's clock.
clips.json  [{"id":"C31","at":123.4,"len":6.0,"file":"clips/C31.mp4","ss":2.0,
              "say":[0.6,5.1], "after":2.0, "under":false}]
  at, len   where the clip sits in the film, in seconds
  ss        seconds skipped at the start of the file (default 0)
  say       first and last spoken moment inside the clip, counted from `at`. Give it whenever the clip has
            music or room noise around the words; without it, the clip's first and last audible sound is used.
  before, after   a different minimum for this clip (a longer rest after a big moment, for example)
  under     true for a silent clip that plays under the narrator; it is skipped
Paths are relative to clips.json. Exit code 1 means at least one gap is too short.
"""
import argparse, json, subprocess, sys
from pathlib import Path
import numpy as np

SR, HOP = 16000, 160  # 10 ms steps

def level(f, ss=0, d=None):
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-ss', str(ss)] + (['-t', str(d)] if d else [])
    raw = subprocess.run(cmd + ['-i', str(f), '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, 'f4'); x = x[:len(x)//HOP*HOP].reshape(-1, HOP)
    return 20*np.log10(np.sqrt((x**2).mean(1)) + 1e-9)

def heard(db):  # True where there is sound: 32 dB under the loud parts, at least 40 ms long
    on = db > np.percentile(db[db > -80], 95) - 32 if (db > -80).any() else np.zeros(len(db), bool)
    run = np.convolve(on, np.ones(4), 'full')
    start = np.where(run >= 4)[0]
    out = np.zeros(len(on), bool)
    for i in start: out[max(0, i-3):i+1] = True
    return out

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument('voice'); p.add_argument('clips'); p.add_argument('--before', type=float, default=.8); p.add_argument('--after', type=float, default=1.2)
a = p.parse_args()
base = Path(a.clips).resolve().parent
vo = np.where(heard(level(a.voice)))[0]*HOP/SR
bad = 0
print(f"{'clip':<14}{'at':>8}{'before':>9}{'after':>9}")
for c in sorted(json.loads(Path(a.clips).read_text()), key=lambda c: c['at']):
    if c.get('under'): continue
    if 'say' in c: s, e = c['say']
    else:
        on = np.where(heard(level(base/c['file'], c.get('ss', 0), c['len'])))[0]
        if not len(on): print(f"{c['id']:<14}{c['at']:>8.1f}   no sound in the clip"); continue
        s, e = on[0]*HOP/SR, (on[-1]+1)*HOP/SR
    s, e = c['at']+s, c['at']+e; mid = (s+e)/2
    over = ((vo > s) & (vo < e)).sum()*HOP/SR
    b, f = vo[vo < mid], vo[vo > mid]
    b = s-b[-1] if len(b) else None; f = f[0]-e if len(f) else None
    why = [w for w, v, m in (('before', b, c.get('before', a.before)), ('after', f, c.get('after', a.after))) if v is not None and v < m-.02]
    if over > .05: why.append(f'narrator talks over it for {over:.1f} s')
    bad += bool(why); show = lambda v: '   none' if v is None else f'{v:7.2f}'
    print(f"{c['id']:<14}{c['at']:>8.1f}{show(b):>9}{show(f):>9}  {'TOO TIGHT: '+', '.join(why) if why else 'ok'}")
print(f'{bad} too tight' if bad else 'all gaps ok'); sys.exit(bool(bad))
