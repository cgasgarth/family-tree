
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const npx=path.join(os.homedir(),'.npm','_npx');
const mod=fs.readdirSync(npx).map(d=>path.join(npx,d,'node_modules','playwright-core','index.mjs')).find(f=>fs.existsSync(f));
const {chromium}=await import(mod);
const b=await chromium.launch({channel:'chrome',headless:true}); const out={errors:[]};
const page=await b.newPage({viewport:{width:1440,height:900}});
page.on('pageerror',e=>out.errors.push(String(e))); page.on('console',m=>m.type()==='error'&&out.errors.push(m.text()));
page.on('requestfailed',r=>out.errors.push('failed '+r.url()));
await page.goto('http://127.0.0.1:8765/'); await page.waitForTimeout(1500);
const h=()=>page.textContent('#person h2');
await page.click('.slot[data-n="28"] .shape'); out.click=await h();
await page.screenshot({path:'/tmp/gg-select.png'});
await page.click('.photos button'); out.lightbox=await page.evaluate(()=>({open:big.open,w:document.querySelector('#big img').naturalWidth}));
await page.keyboard.press('Escape');
await page.click('.climb'); await page.waitForTimeout(1500); out.afterClimbSlots=await page.locator('#fan .slot').count();
await page.screenshot({path:'/tmp/gg-climb.png'});
await page.click('#home'); out.home=await h();
// every person is reachable and visible on the chart
out.unreachable=await page.evaluate(()=>Object.keys(PEOPLE).filter(n=>{ show(n); return !document.querySelector('.slot[data-n="'+n+'"]') || document.querySelector('#person h2').textContent!==(PEOPLE[n].full||PEOPLE[n].given+' '+PEOPLE[n].last); }));
await page.focus('#home').catch(()=>{});
await page.keyboard.press('Escape'); await page.focus('.slot[data-n="2"]'); await page.keyboard.press('Enter'); out.keyboard=await h();
const m=await b.newPage({viewport:{width:390,height:844}}); m.on('pageerror',e=>out.errors.push(String(e)));
await m.goto('http://127.0.0.1:8765/'); await m.waitForTimeout(1500);
out.mobileOverflow=await m.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await m.screenshot({path:'/tmp/gg-mobile.png'});
await m.click('#roll button[data-n="460"]'); await m.waitForTimeout(500); out.mobileDeep=await m.textContent('#person h2');
console.log(JSON.stringify(out)); await b.close();

