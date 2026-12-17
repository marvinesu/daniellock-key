import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve,extname } from 'node:path';
import { chromium } from 'playwright-core';

const preview=readFileSync('artifacts/last-preview.txt','utf8');
const types={'.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.mp4':'video/mp4','.png':'image/png'};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
try {
  for(const width of [1440,390]) {
    for(const [state,dir] of [['baseline',resolve('dist')],['preview',preview],['recovered',resolve(preview,'../recovered')]]) {
      const page=await browser.newPage({viewport:{width,height:920},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      // Intercept every request including fonts, maps and form submissions.
      await page.route('**/*',async route=>{
        const url=new URL(route.request().url());
        if(url.origin!=='https://pilot.example.test'||route.request().method()!=='GET') return route.abort();
        const file=resolve(dir,'.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
        if(!file.startsWith(dir+'/')||!existsSync(file)||!statSync(file).isFile()) return route.fulfill({status:404});
        const body=readFileSync(file);
        return route.fulfill({status:200,body,contentType:types[extname(file)] || 'application/octet-stream'});
      });
      await page.goto('https://pilot.example.test/',{waitUntil:'load'});
      await page.evaluate(()=>document.fonts.ready);
      const hero=page.locator('.banner-photo img').first();
      await hero.evaluate(img=>img.decode());
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2),'page overflow');
      if(state==='preview') {
        assert.equal(await page.locator('h1').textContent(),'Example mobile project');
        assert.match(await hero.getAttribute('src'),/locksmith-square/);
        assert.match(await page.locator('#nav .nav-group-trigger').first().textContent(),/^Our services/);
        const video=page.locator('main .studio-block video').first();
        await video.scrollIntoViewIfNeeded();
        assert.match(await video.getAttribute('src'),/\.mp4$/);
        assert.deepEqual(await page.locator('main > [data-studio-native]').evaluateAll(nodes=>nodes.slice(0,2).map(n=>n.dataset.studioNative)),['native-2','native-1']);
        await page.screenshot({path:`artifacts/${state}-video-${width}.png`,animations:'disabled'});
        await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      } else {
        assert.ok((await page.locator('h1').innerText()).includes('Hollywood'));
        assert.equal(await page.locator('[data-studio-block]').count(),0);
      }
      await page.screenshot({path:`artifacts/${state}-${width}.png`,animations:'disabled'});
      if(state==='preview') {
        await page.goto('https://pilot.example.test/blog/example-post/');
        await page.getByText('A fictional article for review only.',{exact:true}).waitFor();
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://danielslockkey.com/blog/example-post/');
      }
      assert.deepEqual(errors,[]);
      await page.close();
      console.log('OK',state,width);
    }
  }
} finally {await browser.close();}
