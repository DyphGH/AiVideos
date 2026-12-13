// Capa Hit0Ms queda 3D: node cover.js <frame.png> <saida.jpg> "<FAIXA>"  → 1080x1920 JPG com "PAUSE AT 0ms" + faixa
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const [img,outp,band='VIRAL FOODS']=process.argv.slice(2);const fd=path.join(__dirname,'v01-viral-foods','fonts');
const f64=n=>fs.readFileSync(path.join(fd,n)).toString('base64');const b64=fs.readFileSync(img).toString('base64');
const html=`<html><head><style>@font-face{font-family:Anton;src:url(data:font/woff2;base64,${f64('anton-latin-400-normal.woff2')})}
@font-face{font-family:Inter;font-weight:800;src:url(data:font/woff2;base64,${f64('inter-latin-800-normal.woff2')})}
*{margin:0}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:url(data:image/png;base64,${b64});background-size:cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0) 32%,rgba(0,0,0,0) 62%,rgba(0,0,0,.6))}
.band{position:absolute;top:120px;left:50%;transform:translateX(-50%) rotate(-3deg);padding:14px 48px 10px;background:#ff2d55;color:#fff;font-family:Anton;font-size:96px;letter-spacing:4px;border:7px solid #111;border-radius:22px;white-space:nowrap;box-shadow:0 10px 0 rgba(0,0,0,.4)}
.t{position:absolute;left:0;right:0;top:1300px;text-align:center;font-family:Anton;font-size:210px;line-height:.95;color:#fff;text-shadow:0 8px 40px rgba(0,0,0,.9),0 0 6px #000}
.t b{font-weight:400;color:#2bff7a;font-size:260px}
.h{position:absolute;left:0;right:0;top:1770px;text-align:center;font-family:Inter;font-weight:800;font-size:40px;color:#ffd23f;text-shadow:0 3px 14px #000}</style></head>
<body><div class="sh"></div><div class="band">${band}</div><div class="t">PAUSE AT<br><b>0ms</b></div><div class="h">@hit0ms</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:outp,type:'jpeg',quality:88});await b.close();})();
