export async function onRequest(context) {
  const unauthorized = () => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Amada Residence | Private Preview</title><style>html{color:#eee;background:#151719;font-family:Georgia,serif}body{min-height:95vh;margin:0;display:grid;place-items:center;text-align:center}main{padding:2rem;max-width:32rem}small{letter-spacing:.32em;text-transform:uppercase;color:#cabfb2}h1{font-size:clamp(2.25rem,7vw,4rem);font-weight:400;line-height:1.08}p{font:1rem/1.8 system-ui;color:#c2c2c2}</style><main><small>Amada Residence</small><h1>Not for everyone.<br>Perhaps, for you.</h1><p>Private access until our official launch.</p></main></html>',
    { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Amada Residence Private Access", charset="UTF-8"', "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow", "Vary": "Authorization" } }
  );
  // Missing or malformed configuration denies access, including static assets.
  const expected = context.env.AMADA_PRELAUNCH_PASSWORD_SHA256;
  if (typeof expected !== "string" || !/^[0-9a-f]{64}$/.test(expected)) return unauthorized();
  const authorization = context.request.headers.get("Authorization") || "";
  const match = /^Basic ([A-Za-z0-9+/]+={0,2})$/i.exec(authorization);
  if (!match || match[1].length > 512) return unauthorized();
  let credentials;
  try { credentials = atob(match[1]); } catch { return unauthorized(); }
  const colon = credentials.indexOf(":");
  if (colon < 0 || credentials.slice(0, colon) !== "amada") return unauthorized();
  const password = credentials.slice(colon + 1);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)));
  const expectedBytes = new Uint8Array(expected.match(/../g).map(s => parseInt(s, 16)));
  let mismatch = 0;
  for (let i = 0; i < digest.length; i++) mismatch |= digest[i] ^ expectedBytes[i];
  if (mismatch !== 0) return unauthorized();
  // Keep authenticated content out of public/shared caches.
  const upstream = await context.next();
  const response = new Response(upstream.body, upstream);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.append("Vary", "Authorization");
  return response;
}
