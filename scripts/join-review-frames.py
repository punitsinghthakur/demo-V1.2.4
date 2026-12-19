"""Frame-exact local concatenation: raw frames streamed through pipes, never stored on disk."""
import pathlib, subprocess, shutil,sys
r=pathlib.Path(sys.argv[1]).resolve()
dest=pathlib.Path(sys.argv[2]).resolve()
clips=[pathlib.Path(x.removeprefix("file '").removesuffix("'")) for x in (r/'list.txt').read_text().splitlines()]
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pixel_format','yuv420p','-video_size','1280x720','-framerate','12','-i','pipe:0','-i',str(r/'new-audio.wav'),'-c:v','libx264','-preset','veryfast','-crf','20','-threads','3','-c:a','aac','-b:a','128k','-movflags','+faststart',str(dest)],stdin=subprocess.PIPE)
try:
 for clip in clips:
  dec=subprocess.Popen(['ffmpeg','-v','error','-ignore_editlist','1','-i',str(clip),'-an','-pix_fmt','yuv420p','-f','rawvideo','pipe:1'],stdout=subprocess.PIPE)
  shutil.copyfileobj(dec.stdout,enc.stdin,length=1024*1024)
  dec.stdout.close()
  if dec.wait()!=0:raise RuntimeError('Decode failed '+str(clip))
finally:enc.stdin.close()
if enc.wait()!=0:raise RuntimeError('Encode failed')
