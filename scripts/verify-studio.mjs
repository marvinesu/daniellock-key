import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {cpSync,existsSync,readFileSync,readdirSync,mkdirSync,writeFileSync,mkdtempSync} from 'node:fs';
import {resolve} from 'node:path';
import {readPage,renderPage} from './astro.ts';
import {applyChanges} from './apply-studio.mjs';

const sha = text => createHash('sha256').update(text).digest('hex');
const load = path => readFileSync(path,'utf8');
const report=JSON.parse(load('dist/studio-build.json'));
const paths=readdirSync('dist',{recursive:true}).filter(n=>n.endsWith('index.html'));
let checked=0;
for(const filename of paths) {
  const html=load('dist/'+filename);
  const path='/'+filename.replace(/index\.html$/,'');
  const data=readPage(html,path);
  if(data.kind==='existing') {
    assert.deepEqual(readPage(renderPage(html,data,report.domain),path),data);
    checked++;
  }
}
assert.ok(checked>45);
const html=load('dist/index.html');
const orig=readPage(html,'/');
assert.throws(()=>renderPage(html,{...orig,navigation:[{label:'Bad',href:'javascript:alert(1)'}]},report.domain));
assert.throws(()=>renderPage(html,{...orig,path:'/../unsafe/'},report.domain));
assert.throws(()=>renderPage(html,{...orig,sections:[{type:'html',id:'oops',heading:'Unsafe',body:'<script>'}]},report.domain));
assert.throws(()=>renderPage(html,{...orig,hero:{src:'asset:11111111-1111-1111-1111-111111111111',alt:'Private'}},report.domain));

if(!Object.keys(report.pages).length) {
  const base=resolve('artifacts');mkdirSync(base,{recursive:true});
  const dir=mkdtempSync(resolve(base,'study-')), output=resolve(dir,'preview'), content=resolve(dir,'content');
  mkdirSync(content,{recursive:true});cpSync('dist',output,{recursive:true});
  const page=structuredClone(orig);
  page.headline='Example mobile project';
  page.intro='A fictitious revision for the isolated browser test.';
  page.title='Example project | Private review';
  page.hero={src:'/images/locksmith-square.webp',alt:'Example photo'};
  page.navigation[0].label='Our services';
  page.sections.splice(0,2,page.sections[1],page.sections[0]);
  page.sections.unshift({type:'video',id:'example-video',heading:'Example project video',body:'An example of the workmanship visitors can see before booking.',src:'/videos/social/sticky-lock-hollywood-lock-repair.mp4'});
  const article={...page,path:'/blog/example-post/',kind:'article',hero:page.hero,sources:['https://example.com/'],sections:[
    {type:'text',id:'example-text',heading:'Example details',body:'A fictional article for review only.'}
  ]};
  const save = p => writeFileSync(resolve(content,sha(p.path)+'.json'),JSON.stringify({
    revisionId:'11111111-1111-4111-8111-111111111111',templateHash:sha(JSON.stringify(orig)),page:p,
  }));
  save(page);save(article);
  applyChanges({content,output});
  const edited=load(resolve(output,'index.html'));
  const hostile=structuredClone(page);hostile.sections[0].body='<script>Never execute</script>';
  assert.ok(renderPage(html,hostile,report.domain).includes('&lt;script&gt;Never execute&lt;/script&gt;'));
  assert.ok(!edited.includes('<script>Never execute'));
  assert.deepEqual(readPage(edited,'/'),page);
  assert.ok(load(resolve(output,'sitemap-0.xml')).includes('/blog/example-post/'));
  assert.ok(load(resolve(output,'blog/example-post/index.html')).includes('A fictional article'));
  assert.deepEqual(readPage(load(resolve(output,'blog/example-post/index.html')),article.path),article);
  assert.equal(load('dist/index.html'),html);
  const restored=resolve(dir,'recovered');cpSync('dist',restored,{recursive:true});
  applyChanges({content:resolve(dir,'empty'),output:restored});
  assert.equal(sha(load(resolve(restored,'index.html'))),sha(html));
  assert.ok(!existsSync(resolve(restored,'blog/example-post/')));
  writeFileSync(resolve(base,'last-preview.txt'),output);
}
console.log(JSON.stringify({checked, publishedOverlays:Object.keys(report.pages).length,originalHomepage:sha(html)}));
