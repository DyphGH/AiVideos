# python3 render-fundos.py <pasta-saida> [cena ...] — gera os fundos premium (PNG 1080x1920) a partir de fundos.html
import sys,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));out=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '.');names=sys.argv[2:] or ['hallway']
os.makedirs(out,exist_ok=True)
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=here);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',e))
  pg.goto(f'http://127.0.0.1:{srv.server_port}/fundos.html');pg.wait_for_function('window.ready===true',timeout=60000)
  for n in names:
    pg.evaluate(f'renderScene("{n}")');pg.screenshot(path=os.path.join(out,n+'-premium.png'));print(n)
  b.close()
