import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { pageSchema, renderPage, readPage } from './astro.ts';

const sha256 = data => createHash('sha256').update(data).digest('hex');
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const htmlAt = (dir,path) => resolve(dir,'.'+path,'index.html');
const reserved = new Set(['/services/','/contact-us/','/vehicle-lockout/','/keys-locked-in-car/','/emergency-vehicle-entry/','/hollywood/']);

export function applyChanges({ root=process.cwd(), output=resolve(root,'dist'), content=resolve(root,'studio/pages') }={}) {
  const site = json(resolve(root,'webxni.site.json'));
  const commit = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA;
  const report = { version:1, site:site.websiteId, domain:site.canonicalDomain,
    adapter:site.adapter, renderer:sha256(readFileSync(resolve(root,'scripts/astro.ts'))),
    commit:/^[a-f0-9]{40}$/.test(commit ?? '') ? commit : null, pages:{} };
  const files = existsSync(content) ? readdirSync(content).filter(f=>f.endsWith('.json')).sort() : [];
  const home = readFileSync(htmlAt(output,'/'),'utf8');
  const updates = [], newUrls=[];
  for (const file of files) {
    const data = json(resolve(content,file));
    const page = pageSchema.parse(data.page);
    const path = page.path;
    if (file !== sha256(path)+'.json' || reserved.has(path) || path.startsWith('/services/') || !/^[a-f0-9-]{36}$/.test(data.revisionId))
      throw Error('Invalid or reserved Studio route');
    const target=htmlAt(output,path);
    if(relative(output,target).startsWith('..')) throw Error('Route outside the build');
    const existing = page.kind === 'existing';
    if (existing !== existsSync(target)) throw Error('Route conflict at ' + path);
    const template = existing ? readFileSync(target,'utf8') : home;
    const original = readPage(template,existing ? path : '/');
    if (sha256(JSON.stringify(original)) !== data.templateHash) throw Error('The Astro source changed. Review and rebase '+path);
    const rendered = renderPage(template,page,site.canonicalDomain);
    for (const [,src] of rendered.matchAll(/(?:src|poster)="(\/studio-media\/[^"]+)"/g)) {
      if(!/^\/studio-media\/[a-f0-9]{64}\.(jpg|png|webp|avif|gif|mp4|webm)$/.test(src)) throw Error('Invalid media path');
      const asset = resolve(output,'.'+src);
      if (!statSync(asset).isFile() || !src.includes(sha256(readFileSync(asset)))) throw Error('Missing or changed media for '+path);
    }
    if (!existing) newUrls.push(`https://${site.canonicalDomain}${path}`);
    if ((rendered.match(/<h1(?:\s|>)/g) || []).length !== 1 || !rendered.includes(`href="https://${site.canonicalDomain}${path}"`)) throw Error('Heading or canonical check failed at '+path);
    updates.push({target,rendered});
    report.pages[path]={revisionId:data.revisionId,hash:sha256(rendered),templateHash:data.templateHash};
  }
  for(const {target,rendered} of updates) {
    mkdirSync(dirname(target),{recursive:true});
    writeFileSync(target,rendered);
  }
  if(newUrls.length) {
    const map = resolve(output,'sitemap-0.xml');
    const xml = readFileSync(map,'utf8');
    if(!xml.includes('</urlset>')) throw Error('Unexpected sitemap format');
    writeFileSync(map,xml.replace('</urlset>',newUrls.map(u=>`<url><loc>${u}</loc></url>`).join('')+'</urlset>'));
  }
  // Contains public release identifiers only. The client never calls Studio.
  writeFileSync(resolve(output,'studio-build.json'),JSON.stringify(report));
  return report;
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const result=applyChanges();
  console.log('Validated Studio overlays:',Object.keys(result.pages).length);
}
