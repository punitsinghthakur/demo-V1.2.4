"""Rebuild V1.2.1 review from V1.2.0 720p visual render, splitting at cues.
No previous audio reused; FFmpeg/ffprobe required. Use full renderer for freshly generated geometry.
"""
import json, math, pathlib, subprocess, wave, shutil, struct, sys, time
root=pathlib.Path(__file__).resolve().parents[1]
def read(p):return json.loads((root/p).read_text(encoding='utf-8'))
def run(*args):subprocess.run(list(map(str,args)),check=True)
old=read('stories/bhopal-1984-V1.2.0.json')['scenes']; new=read('stories/bhopal-1984.json')['scenes']; streaming='--wait-for-workers' in sys.argv; script=read('documentary/bhopal-script.json') if streaming else None
src=root/'previews/Bhopal-Gas-Tragedy-1984-V1.2.0-LEGACY.mp4'
st=root/'out/retime-review';st.mkdir(parents=True,exist_ok=True)
fps=12;rate=24000
rnd=lambda x:math.floor(x+.5)
old_start=new_start=0;segments=[];audio_parts=[]
for i,(o,n) in enumerate(zip(old,new)):
 if streaming and i<len(script):
  stage=root/'out/native-parallel';meta=stage/f'{i}.json'
  while not meta.exists():time.sleep(2)
  # Worker writes small JSON only after complete WAV; retry a transient partial file.
  for attempt in range(5):
   try:r=json.loads(meta.read_text(encoding='utf-8'));break
   except json.JSONDecodeError:time.sleep(1)
  else:raise RuntimeError('Worker metadata incomplete')
  n=dict(n);n['duration']=r['duration'];n['audio']={'narration':r['file']};n['cues']=[]
  for a in (script[i].get('action'),script[i].get('extra')):
   if a:n['cues'].append({'action':a['action'],'at':math.ceil(r['starts'][a['lineIndex']]*24)/24})
 of=rnd(o['duration']*fps);nf=rnd(n['duration']*fps)
 oc={c['action']:math.ceil(c['at']*fps-1e-8) for c in o.get('cues',[])}
 nc={c['action']:math.ceil(c['at']*fps-1e-8) for c in n.get('cues',[])}
 assert oc.keys()==nc.keys()
 actions=sorted(oc,key=oc.get)
 oa=[0]+[oc[k] for k in actions]+[of];na=[0]+[nc[k] for k in actions]+[nf]
 assert all(oa[j]<oa[j+1] and na[j]<na[j+1] for j in range(len(oa)-1))
 # Split at every action start; scale motion on each interval separately.
 clips=[]
 for j in range(len(oa)-1):
  os,oe=oa[j:j+2];ns,ne=na[j:j+2];length=ne-ns
  dest=st/f'{i:02}-{j:02}.mp4'
  vf=f'trim=end_frame={oe-os},setpts=(PTS-STARTPTS)*{length/(oe-os):.12f},fps={fps},tpad=stop_mode=clone:stop_duration=1,trim=end_frame={length},setpts=N/({fps}*TB)'
  run('ffmpeg','-v','error','-y','-ss',f'{(old_start+os)/fps:.9f}','-i',src,'-an','-vf',vf,'-frames:v',length,'-c:v','libx264','-preset','veryfast','-crf',19,'-pix_fmt','yuv420p','-threads',2,dest)
  clips.append(dest);segments.append(dest)
 if n.get('audio',{}).get('narration'):
  with wave.open(str((root/'out/native-parallel' if streaming else root/'public/audio')/n['audio']['narration']),'rb') as w:
   assert w.getframerate()==rate and w.getnchannels()==1 and w.getsampwidth()==2
   raw=w.readframes(w.getnframes())
 else:raw=b''
 target=nf*rate//fps*2
 # A rounding difference of < 1/2 frame is absorbed in the trailing silence.
 audio_parts.append(raw[:target].ljust(target,b'\0'))
 old_start+=of;new_start+=nf
 print(f'{i+1:02} scenes retimed, {nf/fps:.2f}s',flush=True)
with wave.open(str(st/'new-audio.wav'),'wb') as w:
 w.setparams((1,2,rate,0,'NONE','not compressed'));w.writeframes(b''.join(audio_parts))
(st/'list.txt').write_text('\n'.join("file '"+p.as_posix()+"'" for p in segments),encoding='utf-8')
output=root/'out/bhopal-1984-native-hindi-review.mp4'
run(sys.executable,root/'scripts/join-review-frames.py',st,output)
print('Written',output,'frames',new_start,flush=True)
