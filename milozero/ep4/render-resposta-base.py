# python3 render.py <saida.mp4> <audio.wav> [seguidores] [fps] [escala]
import sys,os,subprocess,threading,http.server,functools,tempfile,shutil
from playwright.sync_api import sync_playwright
out,aud=sys.argv[1],sys.argv[2];foll=sys.argv[3] if len(sys.argv)>3 else '2000'
fps=int(sys.argv[4]) if len(sys.argv)>4 else 30;scale=float(sys.argv[5]) if len(sys.argv)>5 else 1
here=os.path.dirname(os.path.abspath(__file__))
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=here);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
tmp=tempfile.mkdtemp()
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=scale);pg.on('pageerror',lambda e:print('ERR',e))
  pg.goto(f'http://127.0.0.1:{srv.server_port}/resposta-base.html?d='+os.environ.get('SDUR','30')+'&fan='+os.environ.get('FAN','0')+'&mode='+os.environ.get('MODE','')+'&g='+os.environ.get('G','0')+f'&f={foll}');pg.wait_for_function('window.ready===true',timeout=60000)
  dur=pg.evaluate('window.DUR');n=int(dur*fps)
  for i in range(n):
    pg.evaluate(f'renderAt({i/fps})');pg.screenshot(path=f'{tmp}/f{i:05d}.jpg',type='jpeg',quality=92)
    if i%150==0:print(i,'/',n,flush=True)
  b.close()
subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(fps),'-i',f'{tmp}/f%05d.jpg','-i',aud,'-c:v','libx264','-preset','veryfast','-crf','18',
  '-pix_fmt','yuv420p','-vf','scale=1080:1920:flags=lanczos','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],check=True)
shutil.rmtree(tmp);print('ok',out)
