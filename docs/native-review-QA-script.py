import json,wave,math,pathlib,subprocess
r=pathlib.Path('native-v121/Untold-Story-V1.2.1')
story=json.loads((r/'stories/bhopal-1984.json').read_text());timing=json.loads((r/'documentary/bhopal-timing.json').read_text())
assert len(story['scenes'])==17 and len(timing)==16
global_frame=0;checks=[]
for i,(s,t) in enumerate(zip(story['scenes'],timing)):
 name=s['audio']['narration'];assert name.startswith('bhopal-native-')
 with wave.open(str(r/'public/audio'/name),'rb') as w:
  assert w.getframerate()==24000 and w.getnchannels()==1 and w.getsampwidth()==2
  d=w.getnframes()/24000
 assert d<=s['duration']+1e-8 and s['duration']-d<1/24+1e-8
 for c in s.get('cues',[]):
  assert any(abs(c['at']-math.ceil(x*24)/24)<1e-8 for x in t['segmentStarts'])
  checks.append((i+1,c['action'],(global_frame+math.ceil(c['at']*12-1e-8))/12))
 global_frame+=math.floor(s['duration']*12+.5)
global_frame+=96
v=r/'out/bhopal-1984-native-hindi-review.mp4'
probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,avg_frame_rate,nb_frames,duration:format=size,duration','-of','json',str(v)]));print('Video:',json.dumps(probe));print('Expected frames',global_frame,'cue checks',checks);assert int(probe['streams'][0]['nb_frames'])==global_frame
qa=pathlib.Path('native-final-qa');qa.mkdir(exist_ok=True)
for i,a,t in checks:
 for label,tt in [('before',max(0,t-0.25)),('after',t+1.5)]:
  subprocess.run(['ffmpeg','-v','error','-y','-ss',str(tt),'-i',str(v),'-frames:v','1','-vf','scale=640:360',str(qa/f'{i}-{a}-{label}.jpg')],check=True)
print('All source WAVs and scheduled cue offsets verified')
