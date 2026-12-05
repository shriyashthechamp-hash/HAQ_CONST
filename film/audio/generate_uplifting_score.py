#!/usr/bin/env python3
"""
HAQ Product Film — Energetic, Uplifting & Inspiring Instrumental Score (D Major, 114 BPM)
Generates 48 kHz 16-bit stereo WAV: film/audio/stems/music_uplifting.wav (125.0s exact)
- Bright, hopeful Dmaj9 -> A/C# -> Bm7 -> Gmaj9 progression
- Driving warm acoustic-pluck / marimba arpeggios
- Lush airy string pad (carved slightly in mid-presence for crystal-clear voiceover)
- Confident modern soft kick + shaker pulse from Chapter 3 Reveal (0:46) through Chapter 4 (1:45)
- Sparkling brass/bell shimmer cues on key transitions & closing lockup
"""
import math
import os
import random
import struct
import wave

SR = 48000
DURATION = 125.056  # Matches HAQ_Product_Film_4K_Master.mp4 exact duration
N = int(SR * DURATION)
BPM = 114.0
BEAT = 60.0 / BPM          # ~0.5263s per beat
BAR = BEAT * 4.0           # ~2.1053s per bar

os.makedirs("film/audio/stems", exist_ok=True)
os.makedirs("film/public/audio", exist_ok=True)

# D Major / Uplifting Pitch Table (Hz)
NOTES = {
    "G2": 98.00, "A2": 110.00, "B2": 123.47, "C#3": 138.59, "D3": 146.83,
    "E3": 164.81, "F#3": 185.00, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C#4": 277.18, "D4": 293.66, "E4": 329.63, "F#4": 369.99, "G4": 392.00,
    "A4": 440.00, "B4": 493.88, "C#5": 554.37, "D5": 587.33, "E5": 659.25, "F#5": 739.99
}

# 4-bar uplifting progression: Dmaj9 -> A/C# -> Bm7 -> Gmaj9
CHORDS = [
    {"bass": "D3",  "pad": ["D3", "F#3", "A3", "E4"], "arp": ["D4", "F#4", "A4", "E5", "D5", "A4", "F#4", "E4"]},
    {"bass": "C#3", "pad": ["C#3", "E3", "A3", "E4"], "arp": ["C#4", "E4", "A4", "C#5", "E5", "C#5", "A4", "E4"]},
    {"bass": "B2",  "pad": ["B2", "D3", "F#3", "A3"], "arp": ["B3", "D4", "F#4", "A4", "D5", "A4", "F#4", "D4"]},
    {"bass": "G2",  "pad": ["G2", "B2", "D3", "A3"],  "arp": ["G3", "B3", "D4", "A4", "B4", "A4", "F#4", "D4"]},
]

buf_l = [0.0] * N
buf_r = [0.0] * N

def energy_curve(t):
    """Smooth chapter-aware energy curve (0.55..1.0): hopeful open -> reflective Ch2 -> vibrant lift Ch3/Ch4 -> soaring Ch5."""
    if t < 22.0:
        return 0.62 + 0.14 * (t / 22.0)
    elif t < 44.5:
        return 0.56
    elif t < 46.5:
        return 0.56 + 0.44 * ((t - 44.5) / 2.0)
    elif t < 105.0:
        return 0.96
    elif t < 118.0:
        return 0.88
    else:
        return max(0.0, 0.88 * (1.0 - (t - 118.0) / 7.056))

# 1. Warm Uplifting String Pad + Sub-Bass Foundation
total_bars = int(math.ceil(DURATION / BAR))
for b in range(total_bars):
    chord = CHORDS[b % len(CHORDS)]
    bar_start = b * BAR
    bar_end = min(DURATION, (b + 1) * BAR)
    i0 = int(bar_start * SR)
    i1 = int(bar_end * SR)
    bass_f = NOTES[chord["bass"]] * 0.5  # warm octave below
    pad_freqs = [NOTES[n] for n in chord["pad"]]

    for i in range(i0, i1):
        t = i / SR
        local_u = (t - bar_start) / BAR
        # Smooth crossfade envelope per bar so chords glide seamlessly
        bar_env = min(1.0, local_u / 0.10) * min(1.0, (1.0 - local_u) / 0.08 + 0.25)
        e = energy_curve(t)
        glob = min(1.0, t / 2.0) * min(1.0, max(0.0, (DURATION - t) / 3.5))

        bass = 0.24 * math.sin(2.0 * math.pi * bass_f * t) + 0.08 * math.sin(2.0 * math.pi * bass_f * 2.0 * t)
        pad_l = 0.0
        pad_r = 0.0
        for idx, f in enumerate(pad_freqs):
            detune = 1.0025 if idx % 2 == 0 else 0.9975
            s1 = math.sin(2.0 * math.pi * f * t)
            s2 = math.sin(2.0 * math.pi * f * detune * t + 0.5)
            pad_l += 0.065 * (s1 + 0.5 * s2)
            pad_r += 0.065 * (s2 + 0.5 * s1)

        val_l = (bass + pad_l) * bar_env * e * glob
        val_r = (bass + pad_r) * bar_env * e * glob
        buf_l[i] += val_l
        buf_r[i] += val_r

# 2. Driving Bright Acoustic-Pluck / Marimba 8th-Note Arpeggios
def add_pluck(start_s, freq, amp=0.18, decay=0.45, pan=0.0):
    i0 = int(start_s * SR)
    length = int(min(decay * 3.5, 2.2) * SR)
    gl = amp * (0.55 - 0.35 * pan)
    gr = amp * (0.55 + 0.35 * pan)
    for k in range(length):
        idx = i0 + k
        if idx >= N:
            break
        dt = k / SR
        atk = min(1.0, dt / 0.006)
        env = atk * math.exp(-dt / (decay * 0.42))
        tone = (
            0.68 * math.sin(2.0 * math.pi * freq * dt)
            + 0.22 * math.sin(2.0 * math.pi * freq * 2.0 * dt) * math.exp(-dt * 5.0)
            + 0.10 * math.sin(2.0 * math.pi * freq * 3.0 * dt) * math.exp(-dt * 9.0)
        )
        buf_l[idx] += tone * env * gl
        buf_r[idx] += tone * env * gr

eighth = BEAT / 2.0
step_idx = 0
t_cur = 0.5
while t_cur < DURATION - 4.0:
    bar_idx = int(t_cur // BAR)
    chord = CHORDS[bar_idx % len(CHORDS)]
    arp_note = chord["arp"][step_idx % len(chord["arp"])]
    e = energy_curve(t_cur)
    # In Ch2 (22-44.5s), play sparser quarter-note arps for emotional breathing room
    if 22.0 <= t_cur < 44.5 and (step_idx % 2 == 1):
        t_cur += eighth
        step_idx += 1
        continue
    accent = 1.18 if (step_idx % 4 == 0) else 0.88
    pan = -0.45 if (step_idx % 2 == 0) else 0.45
    add_pluck(t_cur, NOTES[arp_note], amp=0.17 * e * accent, decay=0.52, pan=pan)
    t_cur += eighth
    step_idx += 1

# 3. Soft Uplifting Pulse Kick + Crisp Organic Shaker (Ch 3 Reveal 46.0s -> 118.0s)
rng = random.Random(42)

def add_soft_kick(start_s, amp=0.22):
    i0 = int(start_s * SR)
    length = int(0.18 * SR)
    for k in range(length):
        idx = i0 + k
        if idx >= N:
            break
        dt = k / SR
        freq = 118.0 * math.exp(-dt * 28.0) + 46.0
        env = min(1.0, dt / 0.004) * math.exp(-dt * 18.0)
        s = math.sin(2.0 * math.pi * freq * dt) * env * amp
        buf_l[idx] += s
        buf_r[idx] += s

def add_shaker(start_s, amp=0.045, pan=0.2):
    i0 = int(start_s * SR)
    length = int(0.055 * SR)
    prev = 0.0
    gl = amp * (0.5 - 0.3 * pan)
    gr = amp * (0.5 + 0.3 * pan)
    for k in range(length):
        idx = i0 + k
        if idx >= N:
            break
        dt = k / SR
        env = min(1.0, dt / 0.005) * math.exp(-dt * 48.0)
        white = rng.uniform(-1.0, 1.0)
        # Simple high-pass difference for airy shaker shimmer
        hp = white - prev * 0.75
        prev = white
        buf_l[idx] += hp * env * gl
        buf_r[idx] += hp * env * gr

beat_t = 46.0
b_num = 0
while beat_t < 117.5:
    if b_num % 2 == 0:
        add_soft_kick(beat_t, amp=0.20)
    add_shaker(beat_t + eighth, amp=0.038, pan=-0.25 if b_num % 2 == 0 else 0.25)
    beat_t += BEAT
    b_num += 1

# 4. Inspiring Harmonic Shimmer Accents on Key Visual Reveals
for cue_t in [46.0, 66.0, 105.0, 118.5]:
    add_pluck(cue_t, NOTES["D5"], amp=0.20, decay=2.8, pan=-0.2)
    add_pluck(cue_t + 0.08, NOTES["F#5"], amp=0.18, decay=2.8, pan=0.2)
    add_pluck(cue_t + 0.16, NOTES["A4"], amp=0.16, decay=3.0, pan=0.0)

# Soft limiter & write 48kHz stereo WAV
out_path = "film/audio/stems/music_uplifting.wav"
with wave.open(out_path, "w") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    frames = bytearray()
    for l, r in zip(buf_l, buf_r):
        l = math.tanh(l * 1.15) * 0.92
        r = math.tanh(r * 1.15) * 0.92
        frames += struct.pack("<hh", int(l * 32767), int(r * 32767))
    wf.writeframes(frames)

print(f"Wrote {out_path} ({DURATION:.3f}s @ {SR}Hz stereo)")
