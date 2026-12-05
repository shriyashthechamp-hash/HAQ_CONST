#!/usr/bin/env python3
"""
HAQ Product Film — Original Procedural Cinematic Score & Sound Design Generator
Generates 100% original, royalty-free stereo WAV stems (44.1 kHz, 16-bit):
  1. film/audio/stems/music_bed.wav   (Warm D-Dorian drone + organic plucked pulse, mixed softly for VO headroom)
  2. film/audio/stems/sfx_track.wav   (Chapter swells, reveal brass chime, subtle UI taps, closing resonance)
No AI narration is generated — dedicated narration headroom is preserved.
"""
import math
import os
import struct
import wave

SR = 44100
DURATION = 125.0  # 2:05 (3750 frames @ 30fps)
N = int(SR * DURATION)

os.makedirs("film/audio/stems", exist_ok=True)
os.makedirs("film/public/audio", exist_ok=True)

def write_wav(path, left, right):
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for l, r in zip(left, right):
            li = max(-32767, min(32767, int(l * 32767.0)))
            ri = max(-32767, min(32767, int(r * 32767.0)))
            frames += struct.pack("<hh", li, ri)
        wf.writeframes(frames)

# D-Dorian warm frequency palette (Hz)
D2, A2, D3, E3, F3, G3, A3, C4, D4, E4, F4, A4 = (
    73.42, 110.00, 146.83, 164.81, 174.61, 196.00, 220.00, 261.63, 293.66, 329.63, 349.23, 440.00
)

music_l = [0.0] * N
music_r = [0.0] * N
sfx_l = [0.0] * N
sfx_r = [0.0] * N

# 1. Continuous Warm Tanpura-Inspired Drone + Slow Harmonic Pad (ducked gently for future VO)
for i in range(N):
    t = i / SR
    # Smooth global fade-in (2.5s) and fade-out (4s)
    env = min(1.0, t / 2.5) * min(1.0, max(0.0, (DURATION - t) / 4.0))
    # Subtle chapter dynamic arc (slightly deeper in Ch2 problem, brighter in Ch3/Ch4/Ch5)
    chapter_gain = 0.22
    if 22.0 <= t < 46.0:
        chapter_gain = 0.19
    elif 46.0 <= t < 66.0:
        chapter_gain = 0.28
    elif 66.0 <= t < 105.0:
        chapter_gain = 0.24
    elif t >= 105.0:
        chapter_gain = 0.27

    breath = 0.85 + 0.15 * math.sin(2.0 * math.pi * 0.12 * t)
    d_root = 0.45 * math.sin(2.0 * math.pi * D2 * t) + 0.25 * math.sin(2.0 * math.pi * D3 * t)
    fifth = 0.22 * math.sin(2.0 * math.pi * A2 * t + 0.4)
    # Slow evolving third/seventh colour
    color_freq = F3 if (22.0 <= t < 46.0) else (A3 if t < 66.0 else E3)
    pad = 0.18 * math.sin(2.0 * math.pi * color_freq * t) * (0.6 + 0.4 * math.sin(2.0 * math.pi * 0.08 * t))

    sample_l = (d_root + fifth + pad * 1.08) * breath * chapter_gain * env
    sample_r = (d_root + fifth * 0.94 + pad * 0.92) * breath * chapter_gain * env
    music_l[i] = sample_l
    music_r[i] = sample_r

# 2. Gentle Organic Plucked Motif (soft wooden marimba / santoor-like pulse)
def add_pluck(buf_l, buf_r, start_s, freq, amp=0.14, decay=1.4, pan=0.0):
    start_i = int(start_s * SR)
    length = int(min(decay * 3.0, 4.0) * SR)
    g_l = amp * (0.5 - 0.35 * pan)
    g_r = amp * (0.5 + 0.35 * pan)
    for k in range(length):
        idx = start_i + k
        if idx >= N:
            break
        dt = k / SR
        atk = min(1.0, dt / 0.012)
        env = atk * math.exp(-dt / (decay * 0.45))
        tone = (
            0.70 * math.sin(2.0 * math.pi * freq * dt)
            + 0.22 * math.sin(2.0 * math.pi * freq * 2.0 * dt) * math.exp(-dt * 4.0)
            + 0.08 * math.sin(2.0 * math.pi * freq * 3.0 * dt) * math.exp(-dt * 7.0)
        )
        buf_l[idx] += tone * env * g_l
        buf_r[idx] += tone * env * g_r

motif_notes = [D4, A3, F4, E4, D4, C4, A3, D4]
t_cursor = 2.0
idx_note = 0
while t_cursor < DURATION - 5.0:
    freq = motif_notes[idx_note % len(motif_notes)]
    # Slower, contemplative in Ch1 & Ch2; gently forward-moving in Ch3-Ch5
    step = 2.4 if t_cursor < 46.0 else 1.5
    pan = -0.35 if (idx_note % 2 == 0) else 0.35
    add_pluck(music_l, music_r, t_cursor, freq, amp=0.13, decay=1.5, pan=pan)
    t_cursor += step
    idx_note += 1

# 3. SFX Stem: Chapter Transition Swells, Reveal Brass Chime, Subtle UI Taps
def add_swell(start_s, dur=1.6, base_freq=146.83, amp=0.22):
    start_i = int(start_s * SR)
    length = int(dur * SR)
    for k in range(length):
        idx = start_i + k
        if idx >= N:
            break
        u = k / length
        env = math.sin(math.pi * u) ** 2
        f = base_freq * (1.0 + 0.5 * u)
        val = (math.sin(2.0 * math.pi * f * (k / SR)) + 0.35 * math.sin(2.0 * math.pi * f * 1.5 * (k / SR))) * env * amp
        sfx_l[idx] += val
        sfx_r[idx] += val

# Chapter transitions: 22s, 46s (HAQ Reveal), 66s (Product Showcase), 105s (Outro)
add_swell(21.2, 1.6, D3, 0.18)
add_swell(45.0, 2.0, A3, 0.24)
add_pluck(sfx_l, sfx_r, 46.4, D4, amp=0.26, decay=3.2, pan=0.0)
add_pluck(sfx_l, sfx_r, 46.65, A4, amp=0.22, decay=3.2, pan=0.15)
add_swell(65.2, 1.6, E3, 0.20)
add_swell(104.2, 1.8, D3, 0.20)

# Subtle UI focus taps during Chapter 4 (Product Showcase: 68s - 102s)
for tap_t in [68.5, 76.0, 84.0, 92.0, 99.0]:
    add_pluck(sfx_l, sfx_r, tap_t, A4, amp=0.11, decay=0.35, pan=0.0)

# Closing warm brass chord (119s)
add_pluck(sfx_l, sfx_r, 118.5, D3, amp=0.24, decay=4.5, pan=-0.2)
add_pluck(sfx_l, sfx_r, 118.7, A3, amp=0.20, decay=4.5, pan=0.2)
add_pluck(sfx_l, sfx_r, 118.9, D4, amp=0.18, decay=4.5, pan=0.0)

write_wav("film/audio/stems/music_bed.wav", music_l, music_r)
write_wav("film/audio/stems/sfx_track.wav", sfx_l, sfx_r)
print("Generated music_bed.wav and sfx_track.wav successfully.")
