const {chromium}=require('playwright');
(async()=>{const [,,html,w,h,dur,out]=process.argv;const b=await chromium.launch();
const p=await b.newPage({viewport:{width:+w,height:+h}});await p.goto('file://'+html);await p.evaluate(()=>document.fonts.ready);
const fs=require('fs');fs.mkdirSync(out,{recursive:true});const n=Math.round(dur*30);
for(let i=0;i<n;i++){await p.evaluate(t=>window.render(t),i/30);await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`});}
await b.close();})();
