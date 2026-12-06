# python3 render.py <saida.mp4> [fps] [segundos] [escala]
# Renderiza scene.html (three.js) frame a frame com o Chromium e junta em MP4.
import sys, os, subprocess, threading, http.server, functools, tempfile, shutil
from playwright.sync_api import sync_playwright

out = sys.argv[1] if len(sys.argv) > 1 else 'preview.mp4'
fps = int(sys.argv[2]) if len(sys.argv) > 2 else 24
dur = float(sys.argv[3]) if len(sys.argv) > 3 else 6
scale = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
here = os.path.dirname(os.path.abspath(__file__))
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=here)
H.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
tmp = tempfile.mkdtemp()
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=scale)
    pg.on('pageerror', lambda e: print('ERR', e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/scene.html')
    pg.wait_for_function('window.ready===true')
    n = int(dur * fps)
    for i in range(n):
        pg.evaluate(f'renderAt({i / fps})')
        pg.screenshot(path=f'{tmp}/f{i:04d}.png')
    b.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(fps), '-i', f'{tmp}/f%04d.png',
                '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '20',
                '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', out], check=True)
shutil.rmtree(tmp)
print('ok', out)
