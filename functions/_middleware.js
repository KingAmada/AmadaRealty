const ACCESS_PATH="/__amada_access";
const COOKIE_NAME="__Host-amada_preview";
const SESSION_SECONDS=86400;
const ENCODER=new TextEncoder();
const BASE_HEADERS={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer","Vary":"Cookie"};
const PAGE="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><meta name=\"theme-color\" content=\"#073d2e\"><title>Amada Residence | Private Access</title>\n<style>:root{color-scheme:dark;--emerald:#073d2e;--deep:#031b16;--copper:#d9a47f;--copperlight:#f4cfad;--muted:#c79676;--foil:linear-gradient(117deg,#b97b56 0%,#e2b18b 20%,#f8dbbc 35%,#c58c65 51%,#e9bc97 68%,#b87955 88%,#efd1b1 100%)}\n*{box-sizing:border-box}html{min-height:100%;background:var(--deep)}body{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;color:var(--copperlight);font:14px/1.55 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;isolation:isolate;background:radial-gradient(ellipse at 50% 39%,#115d46 0%,#0b4937 41%,#07392c 66%,#031b16 100%)}\nbody::before{content:\"\";position:fixed;inset:clamp(13px,2.6vw,38px);border:1px solid rgba(218,164,123,.22);pointer-events:none;z-index:-1}\nbody::after{content:\"\";position:fixed;inset:0;background:linear-gradient(125deg,transparent 14%,rgba(238,211,166,.038) 49%,transparent 75%);pointer-events:none;z-index:-2}\nmain{width:100%;display:grid;place-items:center;padding:clamp(42px,7vh,80px) 28px}\n.gate{width:min(100%,1040px);text-align:center}\n.phrases{position:relative;display:grid;align-items:center;min-height:clamp(180px,34vh,340px);margin:0 auto}\n.phrase{grid-area:1/1;align-self:center;opacity:0;transform:translateY(9px);visibility:hidden;transition:opacity 850ms ease,transform 850ms ease,visibility 850ms;line-height:1.04;letter-spacing:-.045em;font-family:\"Baskerville\",\"Times New Roman\",Georgia,serif;font-weight:400;font-size:clamp(3.2rem,7.3vw,7.5rem);margin:0;color:var(--copperlight);background:var(--foil);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}\n.phrase.active{opacity:1;transform:translateY(0);visibility:visible}.phrase span{display:block;font-style:italic}.phrase.long{font-size:clamp(2.55rem,5.6vw,5.9rem);line-height:1.13}\n.access{width:min(100%,380px);margin:clamp(18px,5vh,54px) auto 0}\n.input-row{display:flex;align-items:center;border-bottom:1px solid rgba(232,184,144,.50);transition:border-color .2s;gap:10px}\n.input-row:focus-within{border-color:var(--copperlight)}\ninput{width:100%;min-width:0;padding:13px 0 16px;border:0;background:transparent;color:var(--copperlight);font:18px/1.5 system-ui,sans-serif;letter-spacing:.14em;outline:none;border-radius:0}input::placeholder{font-size:14px;letter-spacing:.045em;color:#d3ad91;opacity:1}\nbutton{width:44px;height:44px;border:1px solid rgba(232,184,144,.55);background:transparent;display:grid;place-items:center;border-radius:50%;color:var(--copperlight);cursor:pointer;flex:none;margin-bottom:7px;transition:background .2s,color .2s,border-color .2s}\nbutton:hover,button:focus-visible{background:var(--foil);color:var(--deep);border-color:var(--copperlight);outline:0}button svg{width:18px;height:18px}\n.note{font-size:12px;color:var(--copperlight);margin:13px 0 0}.note:empty{display:none}.error{color:#ffd4bf}\n.progress{display:flex;gap:9px;justify-content:center;margin:clamp(28px,6vh,65px) 0 0}.progress span{width:17px;height:2px;background:rgba(232,184,144,.28);border-radius:2px;transition:background .6s,width .6s}.progress span.current{width:32px;background:var(--foil)}\n@media(max-width:540px){.phrases{min-height:212px}.phrase{font-size:clamp(2.65rem,11vw,4.3rem)}.phrase.long{font-size:clamp(2.32rem,8.7vw,3.8rem)}.access{width:min(100%,310px)}main{padding:42px 28px}}\n@media(prefers-reduced-motion:reduce){.phrase,.progress span{transition:none}.phrase{transform:none}}\n@media(forced-colors:active){.phrase{background:none;-webkit-text-fill-color:currentColor;color:CanvasText}}</style></head><body>\n\n<main><section class=\"gate\" aria-label=\"Private entrance\">\n<div class=\"phrases\" aria-live=\"off\"><h1 class=\"phrase active\">Not For Everyone,<span>Perhaps for You.</span></h1><p class=\"phrase\" aria-hidden=\"true\">Beyond <span>Wealth</span></p><p class=\"phrase long\" aria-hidden=\"true\">You've earned the wealth.<span>Now experience the privilege.</span></p></div>\n<form class=\"access\" action=\"/__amada_access\" method=\"post\" id=\"access-form\"><input type=\"hidden\" name=\"return\" id=\"return\" value=\"__RETURN__\"><div class=\"input-row\"><input id=\"password\" aria-label=\"Password\" type=\"password\" name=\"password\" placeholder=\"Enter your password\" autocomplete=\"current-password\" autocapitalize=\"none\" autocorrect=\"off\" spellcheck=\"false\" maxlength=\"256\" required aria-describedby=\"access-note\"><button type=\"submit\" aria-label=\"Enter Amada Residence\" title=\"Enter Amada Residence\"><svg viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M4 12h14m-6-6 6 6-6 6\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button></div><p id=\"access-note\" class=\"note__ERROR_CLASS__\"__ERROR_ROLE__>__NOTE__</p></form>\n<div class=\"progress\" aria-hidden=\"true\"><span class=\"current\"></span><span></span><span></span></div></section></main>\n<script>(function(){var phrases=Array.from(document.querySelectorAll(\".phrase\")),dots=Array.from(document.querySelectorAll(\".progress span\")),i=0;setInterval(function(){phrases[i].classList.remove(\"active\");phrases[i].setAttribute(\"aria-hidden\",\"true\");dots[i].classList.remove(\"current\");i=(i+1)%phrases.length;phrases[i].classList.add(\"active\");phrases[i].removeAttribute(\"aria-hidden\");dots[i].classList.add(\"current\");},6200);var target=document.getElementById(\"return\");if(location.pathname!==\"/__amada_access\"){target.value=location.pathname+location.search+location.hash;}})();</script></body></html>";
const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,"0")).join("");
const bytes=s=>Uint8Array.from(s.match(/../g),n=>parseInt(n,16));
const escapeHtml=s=>s.replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
function safeReturn(value,origin){
  if(typeof value!=="string"||!value.startsWith("/")||value.startsWith("//")||value.includes("\\")||/[\x00-\x1f\x7f]/.test(value))return "/";
  try{const u=new URL(value,origin);if(u.origin!==origin||u.pathname===ACCESS_PATH)return "/";return u.pathname+u.search+u.hash;}catch{return "/";}
}
function lockedPage(destination,status,error,method){
 const body=PAGE.replace("__RETURN__",()=>escapeHtml(destination)).replace("__ERROR_CLASS__",error?" error":"").replace("__ERROR_ROLE__",error?' role="alert"':"").replace("__NOTE__",error?(status===403?"Please reload this page and submit your password again.":"Access not granted. Please check your password."):"");
 return new Response(method==="HEAD"?null:body,{status,headers:{...BASE_HEADERS,"Referrer-Policy":"same-origin","Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'","X-Content-Type-Options":"nosniff"}});
}
async function keyFor(secret){return crypto.subtle.importKey("raw",bytes(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);}
function cookieValue(req){return (req.headers.get("Cookie")||"").split(";").map(s=>s.trim()).find(s=>s.startsWith(COOKIE_NAME+"="))?.slice(COOKIE_NAME.length+1)||"";}
async function sessionValid(req,secret,hostname){
 const token=cookieValue(req),match=/^(\d{10})\.([a-f0-9]{32})\.([a-f0-9]{64})$/.exec(token);
 if(!match)return false;const expires=Number(match[1]),now=Math.floor(Date.now()/1000);
 if(expires<=now||expires>now+SESSION_SECONDS+30)return false;
 const message="amada-private-v2|"+hostname+"|"+match[1]+"."+match[2];
 return crypto.subtle.verify("HMAC",await keyFor(secret),bytes(match[3]),ENCODER.encode(message));
}
async function issueCookie(secret,hostname){
 const expires=Math.floor(Date.now()/1000)+SESSION_SECONDS,nonce=hex(crypto.getRandomValues(new Uint8Array(16)));
 const message="amada-private-v2|"+hostname+"|"+expires+"."+nonce;
 const signature=hex(new Uint8Array(await crypto.subtle.sign("HMAC",await keyFor(secret),ENCODER.encode(message))));
 return COOKIE_NAME+"="+expires+"."+nonce+"."+signature+"; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age="+SESSION_SECONDS;
}
async function passwordValid(password,secret){
 if(typeof password!=="string"||!password||password.length>256)return false;
 const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",ENCODER.encode(password))),expected=bytes(secret);let mismatch=0;
 for(let i=0;i<digest.length;i++)mismatch|=digest[i]^expected[i];return mismatch===0;
}

// Public research is an explicit read-only allowlist. All other routes retain the password gate.
const RESEARCH_HOSTS=new Set(["amadaresidence.com","www.amadaresidence.com"]);
const RESEARCH_PAGES=new Set(["/knowledge/ai-discovery/","/knowledge/architecture/","/knowledge/comparisons/","/knowledge/design-notes/","/knowledge/","/knowledge/life-advantage/","/knowledge/life-stories/","/knowledge/media/"]);
const RESEARCH_ASSETS={
  "/robots.txt": "text/plain",
  "/sitemap.xml": "xml",
  "/llms.txt": "text/plain",
  "/knowledge/project-facts.json": "application/json",
  "/knowledge/life-advantage/evidence.json": "application/json",
  "/favicon.svg": "image/svg+xml",
  "/favicon.ico": "image/",
  "/favicon-48.png": "image/png",
  "/apple-touch-icon.png": "image/png",
  "/amada-brandmark.png": "image/png",
  "/amada-guide-shell-v2.css": "text/css",
  "/knowledge/research-shell.js": "javascript",
  "/amada-masterplan-estate-aerial-angle.jpeg": "image/jpeg",
  "/amada-resort-lagoon-aerial.jpeg": "image/jpeg",
  "/amada-resort-lagoon-pool.jpeg": "image/jpeg",
  "/amada-luxury-villas-palm-lined-street.jpeg": "image/jpeg",
  "/amada-masterplan-estate-aerial.jpeg": "image/jpeg",
  "/amada-estate-entrance-gate-aerial.jpeg": "image/jpeg",
  "/amada-modern-villas-street-palm-lined.jpeg": "image/jpeg"
};
function researchPath(path){
 if(RESEARCH_PAGES.has(path)||Object.hasOwn(RESEARCH_ASSETS,path))return path;
 if(path.endsWith("/index.html")&&RESEARCH_PAGES.has(path.slice(0,-10)))return path.slice(0,-10);
 if(!path.endsWith("/")&&RESEARCH_PAGES.has(path+"/"))return path+"/";
 return null;
}
async function publicResearch(context,url,path){
 const method=context.request.method;
 if(path!==url.pathname)return new Response(null,{status:308,headers:{"Location":path,"Cache-Control":"public, max-age=300","X-Robots-Tag":"index, follow"}});
 const upstream=await context.next();
 if(upstream.status!==200&&upstream.status!==304)return new Response(null,{status:404,headers:BASE_HEADERS});
 const type=(upstream.headers.get("Content-Type")||"").toLowerCase();
 const headers=new Headers(upstream.headers);
 headers.delete("Set-Cookie");headers.set("Cache-Control","public, max-age=300");headers.set("X-Robots-Tag","index, follow");headers.set("X-Content-Type-Options","nosniff");
 if(upstream.status===304)return new Response(null,{status:304,headers});
 const isPage=RESEARCH_PAGES.has(path);
 if(isPage){
  if(!type.includes("text/html"))return new Response(null,{status:404,headers:BASE_HEADERS});
  // A missing route must never expose Pages' SPA fallback. HEAD returns no body.
  const html=method==="HEAD"?null:await upstream.text();
  if(html!==null&&(!html.includes('<main id="guide-content"')||!html.includes('<link rel="canonical" href="https://amadaresidence.com'+path+'">')))return new Response(null,{status:404,headers:BASE_HEADERS});
  if(html!==null){headers.delete('Content-Length');headers.delete('Content-Encoding');}
  return new Response(html,{status:200,headers});
 }
 const expected=RESEARCH_ASSETS[path];
 if(!type.includes(expected)||type.includes("text/html"))return new Response(null,{status:404,headers:BASE_HEADERS});
 return new Response(method==="HEAD"?null:upstream.body,{status:200,headers});
}

export async function onRequest(context){
 const req=context.request,url=new URL(req.url),secret=context.env.AMADA_PRELAUNCH_PASSWORD_SHA256,configured=typeof secret==="string"&&/^[a-f0-9]{64}$/.test(secret);
 const research=(req.method==="GET"||req.method==="HEAD")&&RESEARCH_HOSTS.has(url.hostname)?researchPath(url.pathname):null;
 if(research)return publicResearch(context,url,research);
 let destination=safeReturn(url.pathname+url.search,url.origin);
 if(url.pathname===ACCESS_PATH&&req.method==="POST"){
  if(!configured||Number(req.headers.get("Content-Length"))>4096||!(req.headers.get("Content-Type")||"").startsWith("application/x-www-form-urlencoded"))return lockedPage("/",401,true,req.method);
  const origin=req.headers.get("Origin"),fetchSite=req.headers.get("Sec-Fetch-Site"),fetchMode=req.headers.get("Sec-Fetch-Mode"),fetchDest=req.headers.get("Sec-Fetch-Dest");
  // Older gate responses used no-referrer, which makes native form POSTs send Origin:null.
  // Permit only browser-confirmed same-origin document navigation in that case.
  const sameOriginForm=origin==="null"&&fetchSite==="same-origin"&&fetchMode==="navigate"&&fetchDest==="document";
  if(fetchSite==="cross-site"||fetchSite==="same-site"||(origin&&origin!==url.origin&&!sameOriginForm))return lockedPage("/",403,true,req.method);
  const body=await req.text();if(body.length>4096)return lockedPage("/",401,true,req.method);
  const form=new URLSearchParams(body);destination=safeReturn(form.get("return"),url.origin);
  if(!await passwordValid(form.get("password"),secret))return lockedPage(destination,401,true,req.method);
  return new Response(null,{status:303,headers:{...BASE_HEADERS,Location:destination,"Set-Cookie":await issueCookie(secret,url.hostname)}});
 }
 const allowed=configured&&await sessionValid(req,secret,url.hostname);
 if(!allowed){
  if(req.method!=="GET"&&req.method!=="HEAD"||url.pathname.startsWith("/api/"))return new Response(req.method==="HEAD"?null:'{"error":"Private access required"}',{status:401,headers:{...BASE_HEADERS,"Content-Type":"application/json; charset=utf-8"}});
  return lockedPage(destination,401,false,req.method);
 }
 if(url.pathname===ACCESS_PATH)return new Response(null,{status:303,headers:{...BASE_HEADERS,Location:"/"}});
 const upstream=await context.next(),response=new Response(upstream.body,upstream);
 response.headers.set("Cache-Control",BASE_HEADERS["Cache-Control"]);response.headers.set("X-Robots-Tag",BASE_HEADERS["X-Robots-Tag"]);response.headers.append("Vary","Cookie");return response;
}
