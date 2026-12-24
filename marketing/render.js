const puppeteer=require('C:/Users/uberp/AppData/Local/Temp/podman-desktop-updater/claude/s/795293201237/scratchpad/conv/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:'new'});
const p=await b.newPage();await p.setViewport({width:1080,height:1350,deviceScaleFactor:1});
await p.goto('file:///C:/Users/uberp/Documents/react_project_iqra_2/marketing/poster.html',{waitUntil:'networkidle0'});
await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>{const c=document.querySelector('.perks').getBoundingClientRect().bottom, t=document.querySelector('.cta').getBoundingClientRect().top;return {perksBottom:c,ctaTop:t}});console.log(o);
await p.screenshot({path:'C:/Users/uberp/Documents/react_project_iqra_2/marketing/iqra-poster.png'});await b.close()})();
