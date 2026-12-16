import { describe, it, expect, vi } from 'vitest';
import { isReviewUrl, serveReview, storeLead } from '../worker/studio';
import { pageSchema, publicPath, safeLink } from '../scripts/astro';

describe('Studio adapter boundaries', () => {
  it('does not accept code, external redirects or reserved paths as content', () => {
    for(const input of ['/api/data/','//example.com/','/images/','/x/../y/','/cdn-cgi/','/about?secret=1']) expect(publicPath.safeParse(input).success).toBe(false);
    for(const input of ['//example.com','javascript:alert(1)','/\\example.com','data:text/html,test','https://user:pass@example.com']) expect(safeLink.safeParse(input).success).toBe(false);
    expect(pageSchema.safeParse({schema:1,script:'hello'}).success).toBe(false);
  });
  it('serves only specific read-only versions without forms or indexing', async () => {
    const url = 'https://1234abcd-daniels-lock-key-preview.emarketwizdigit.workers.dev';
    expect(isReviewUrl(new URL(url))).toBe(true);
    expect(isReviewUrl(new URL('https://www.danielslockkey.com'))).toBe(false);
    const assets = {fetch:vi.fn(async ()=>new Response('preview'))};
    const forbidden=await serveReview(new Request(url+'/api/leads',{method:'POST'}),assets);
    expect(forbidden.status).toBe(405);
    expect(assets.fetch).not.toHaveBeenCalled();
    const review=await serveReview(new Request(url),assets);
    expect(review.headers.get('x-robots-tag')).toContain('noindex');
    expect(review.headers.get('content-security-policy')).toContain("form-action 'none'");
  });
  it('sends only signed, consented forms when enabled and preserves fallback', async () => {
    const lead={name:'Fictitious person',phone:'3105550101',service:'Test project',location:'Example',
      details:'Testing',consent:true,page:'https://danielslockkey.com/contact/?private=anything'};
    const post=vi.fn(async (req:Request)=>{
      expect(req.headers.get('x-studio-signature')).toMatch(/^[a-f0-9]{64}$/);
      expect(await req.text()).not.toContain('private');
      return Response.json({stored:true});
    });
    const env={STUDIO_LEADS:{fetch:post},STUDIO_INTAKE_KEY:'fictitious-private-key'};
    expect(await storeLead({},lead)).toBe(false);
    expect(await storeLead(env,{...lead,consent:false})).toBe(false);
    expect(post).not.toHaveBeenCalled();
    expect(await storeLead(env,lead)).toBe(true);
    post.mockRejectedValueOnce(new Error('offline'));
    expect(await storeLead(env,lead)).toBe(false);
  });
});
