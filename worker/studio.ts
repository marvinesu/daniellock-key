// Only version-specific review URLs may render a build without redirecting.
// Disable form submissions, indexing and analytics on these hosts.
export function isReviewUrl(url: URL) {
  return /^[a-f0-9]{8}-daniels-lock-key-preview\.emarketwizdigit\.workers\.dev$/.test(url.hostname);
}

export async function serveReview(request: Request, assets: {fetch(req:Request):Promise<Response>}) {
  const headers = new Headers({
    'x-robots-tag':'noindex, nofollow, noarchive',
    'cache-control':'private, no-store',
    'referrer-policy':'no-referrer',
    'content-security-policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; frame-src 'none'; form-action 'none'; frame-ancestors https://studio.webxni.com https://webxni-studio-preview.emarketwizdigit.workers.dev",
  });
  if (!['GET','HEAD'].includes(request.method) || new URL(request.url).pathname.startsWith('/api/'))
    return new Response('Review builds are read only',{status:405,headers});
  const src = await assets.fetch(request);
  const result = new Response(src.body,src);
  headers.forEach((v,k)=>result.headers.set(k,v));
  return result;
}

export type StudioIntake = {
  STUDIO_LEADS?: {fetch(request:Request):Promise<Response>};
  STUDIO_INTAKE_KEY?: string;
};

// Optional Cloudflare service binding. Only enable after the owner has
// configured and tested delivery in Studio. The original channel remains a fallback.
export async function storeLead(env: StudioIntake, data: {
  name:string; phone:string; service:string; details:string; location:string; page:string; consent:boolean;
}) {
  if(!env.STUDIO_LEADS || !env.STUDIO_INTAKE_KEY || !data.consent) return false;
  try {
    const body=JSON.stringify({eventId:crypto.randomUUID(),type:'form',name:data.name,phone:data.phone,
      service:data.service, message:data.location+'\n'+data.details,consent:true,
      path:new URL(data.page || '/', 'https://danielslockkey.com').pathname.slice(0,200)});
    const time=String(Math.floor(Date.now()/1000));
    const encoder=new TextEncoder();
    const key=await crypto.subtle.importKey('raw',encoder.encode(env.STUDIO_INTAKE_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign']);
    const sig=await crypto.subtle.sign('HMAC',key,encoder.encode(time+'.daniels-main.'+body));
    const signature=Array.from(new Uint8Array(sig),b=>b.toString(16).padStart(2,'0')).join('');
    const response=await env.STUDIO_LEADS.fetch(new Request('https://studio.webxni.com/api/intake/daniels-main',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(4000),body,
      headers:{'content-type':'application/json','x-studio-timestamp':time,'x-studio-signature':signature},
    }));
    return response.ok && (await response.json() as {stored?:boolean}).stored === true;
  } catch { return false; }
}
