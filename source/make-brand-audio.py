"""Compose an original, quiet instrumental pad for the 20-second concept film.
No commercial track, recording, voice or externally sourced music is used.
Requires Python + numpy. FFmpeg encodes / combines the resulting WAV.
"""
from pathlib import Path
import math, sys, wave
import numpy as np
SR=44100
DURATION=20
n=SR*DURATION
audio=np.zeros((n,2),dtype=np.float64)
# Original soft four-chord arrangement with overlapping, gently modulated envelopes.
chords=[[50,57,64,66],[47,54,62,69],[43,50,57,59],[50,57,64,69]]
def f(midi):return 440*2**((midi-69)/12)
for j,chord in enumerate(chords):
    begin=j*5
    start=max(0,begin-.6)
    stop=min(DURATION,begin+5.9)
    i0,i1=int(start*SR),int(stop*SR)
    t=np.arange(i1-i0)/SR
    duration=(i1-i0)/SR
    envelope=np.minimum(np.clip(t/1.4,0,1),np.clip((duration-t)/1.6,0,1))**1.4
    for k,m in enumerate(chord):
        freq=f(m)
        # A pure soft pad with quiet second harmonic and slight stereo variation.
        for channel,pan in [(0,-1),(1,1)]:
            phase=.65*k+.3*channel
            swell=.9+.1*np.sin(2*np.pi*.23*t+phase)
            sig=np.sin(2*np.pi*freq*(1+pan*.0007)*t+phase)+.14*np.sin(2*np.pi*2*freq*t+phase)
            audio[i0:i1,channel]+= .030*envelope*swell*sig
    # A muted bell at each chord change, leaving room for the title to be read.
    for note_index, offset in enumerate([.25,1.7,3.05]):
        begin2=begin+offset
        a,b=int(begin2*SR),min(n,int((begin2+1.8)*SR))
        t2=np.arange(b-a)/SR
        freq=f(chord[(note_index+1)%4]+12)
        env=np.minimum(t2/.055,1)*np.exp(-2.7*t2)*np.minimum((1.8-t2).clip(0)/.12,1)
        tone=(np.sin(2*np.pi*freq*t2)+.18*np.sin(2*np.pi*freq*2*t2))*env*.018
        audio[a:b,0]+=tone*(.9+.05*note_index)
        audio[a:b,1]+=tone*(1.05-.05*note_index)
t=np.arange(n)/SR
audio*=np.minimum(np.clip(t/.8,0,1),np.clip((DURATION-t)/1.3,0,1))[:,None]
audio=np.clip(audio,-.7,.7)
out=Path(sys.argv[1] if len(sys.argv)>1 else 'concept-soundtrack.wav')
with wave.open(str(out),'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
    w.writeframes((audio*32767).astype('<i2').tobytes())
print(f'Original 20-second stereo soundtrack: {out}')
