import sys,os,threading,http.server,functools,cv2,numpy as np
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='.');http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',e))
  pg.goto(f'http://127.0.0.1:{srv.server_port}/ep10.html');pg.wait_for_function('window.ready===true',timeout=60000)
  im=[]
  for t in map(float,sys.argv[1:]):
    pg.evaluate(f'renderAt({t})');im.append(cv2.resize(cv2.imdecode(np.frombuffer(pg.screenshot(type='jpeg',quality=80),np.uint8),1),(324,576),interpolation=cv2.INTER_AREA))
  b.close()
n=5
while len(im)%n:im.append(im[0]*0)
cv2.imwrite('/tmp/s10.jpg',np.vstack([np.hstack(im[i:i+n]) for i in range(0,len(im),n)]))
