/* ===== Visitor stats (Jan 2, 2027) =====
   Sends each tab and game page to Google Analytics under its own address, plus a few actions. The loader in <head> (RKSTAT) stays off on Reed's own devices and the Mac's feed browser. No names, emails, picks or links with keys are sent. */
(function(){if(!window.RKSTAT||typeof gtag!=="function")return;const B="https://reedknapper.com/ratings/";let last=null,first=true;
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g,"and").replace(/['’.]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
/* campaign tags (?utm_source=...) are kept on the first page only, so a link in a bio or a video gets its credit */
const camp=()=>{const q=new URLSearchParams(location.search),o=new URLSearchParams();for(const [k,v] of q)if(/^utm_(source|medium|campaign|content|term|id)$|^gclid$|^fbclid$/.test(k))o.set(k,v.slice(0,80));const s=o.toString();return s?"?"+s:""};
function page(path,title){if(path===last)return;last=path;const d={page_location:B+path+(first?camp():""),page_title:title};if(first){first=false;/* the tag always reports the raw address on its own first; <head> holds it with Google's pause switch until the tag is in, then the landing tab is sent */gtag("set",d);const go=()=>{window["ga-disable-G-XRWE4B54D0"]=false;gtag("set","user_properties",{visitor_type:window.RKSTAT});gtag("event","page_view",Object.assign({},d))};if(window.RKGA===2)go();else window.RKGA=go;return}gtag("set",d);gtag("event","page_view",d)}
const act=(n,p)=>gtag("event",n,p||{});
const cur=()=>{const v=document.querySelector(".view.on");return v?v.id.slice(2):"bets"};
function tab(){const v=cur();if(v==="desk"||v==="graphics")return;if(v==="matchups"&&!document.getElementById("muDetail")?.hidden)return;const h=document.querySelector("#v-"+v+" h1");page(v,(h&&h.textContent.trim().slice(0,80))||v)}
addEventListener("hashchange",()=>setTimeout(tab,60));
if(typeof openMatchup==="function"){const o=openMatchup;window.openMatchup=function(id){const r=o.apply(this,arguments);try{const g=findGame(id);if(g)page("game/"+slug(g.a)+"-vs-"+slug(g.h),g.a+" vs "+g.h)}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,a");if(!b)return;const d=b.dataset;try{
 if(b.closest("#axShare")){if(d.sh==="share"||d.sh==="link"||d.sh==="save")act("share",{method:d.sh==="share"?"share sheet":d.sh==="link"?"copied link":"saved image",content_type:cur()})}
 else if(d.n==="1"||d.n==="1000"||d.n==="10000"){if(b.closest(".gsim,#v-whatif,#simG,.sim"))act("run_simulation",{runs:+d.n,content_type:cur()})}
 else if(d.fp!=null)act("make_pick",{content_type:cur()})
 else if(b.id==="muBack")setTimeout(tab,250)}catch(x){}},true);
addEventListener("appinstalled",()=>act("install_app"));
tab();
})();
