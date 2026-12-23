/* social feeds: posts come from files/social.json on the data branch, with the last built copy as a backup */
(function(){
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let D=/*SOCIAL*/null,k=0;
const when=id=>{const d=(Date.now()-Number((BigInt(id)>>22n)+1288834974657n))/36e5;return d<1?"Just now":d<24?Math.floor(d)+"h ago":d<168?Math.floor(d/24)+"d ago":new Date(Date.now()-d*36e5).toLocaleDateString("en-US",{month:"short",day:"numeric"})};
const ok=d=>d&&Array.isArray(d.x)&&Array.isArray(d.tt)&&d.x.every(p=>/^\d{10,25}$/.test(p.id))&&d.tt.every(p=>/^\d{10,25}$/.test(p.id));
const I={reply:'<path d="M21 12a8 8 0 0 1-8 8H4l2.2-3A8 8 0 1 1 21 12z"/>',rt:'<path d="M4 9l3.5-3.5L11 9M7.5 6v9a3 3 0 0 0 3 3H13M20 15l-3.5 3.5L13 15M16.500 18V9a3 3 0 0 0-3-3H11"/>',like:'<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const txt=s=>E(s).replace(/(^|\s)#(?=\w*[A-Za-z])(\w+)/g,'$1<a href="https://x.com/hashtag/$2" target="_blank" rel="noopener">#$2</a>').replace(/(^|\s)@(\w{2,15})/g,'$1<a href="https://x.com/$2" target="_blank" rel="noopener">@$2</a>');
function xs(){$("soX").innerHTML=D.x.slice(0,4).map(p=>{const u="https://x.com/ReedKnapperCFB/status/"+p.id,im=/^https:\/\/pbs\.twimg\.com\//.test(p.img||"")?p.img:"";return `<article class="xp"><div class="xh"><img src="rk-logo.png?v=1" alt="" width="40" height="40"><div><b>Reed Knapper</b><span>@ReedKnapperCFB · <a href="${u}" target="_blank" rel="noopener">${p.pin?"Pinned":when(p.id)}</a></span></div></div><p>${txt(p.t)}</p>${im?`<a class="xi${p.v?" v":""}" href="${u}" target="_blank" rel="noopener" aria-label="${p.v?"Watch the video":"See the post"} on X"><img src="${E(im)}" alt="" loading="lazy"></a>`:""}<div class="xa"><a href="https://x.com/intent/tweet?in_reply_to=${p.id}" data-pop>${ic("reply")}Reply</a><a href="https://x.com/intent/retweet?tweet_id=${p.id}" data-pop>${ic("rt")}Repost</a><a href="https://x.com/intent/like?tweet_id=${p.id}" data-pop>${ic("like")}Like</a></div></article>`}).join("");
  $("soX").querySelectorAll(".xi img").forEach(i=>i.onerror=()=>i.closest(".xi").remove())}
function tt(go){const p=D.tt[k];if(!p)return;$("soT").innerHTML=`<iframe src="https://www.tiktok.com/player/v1/${p.id}?rel=0&description=0&music_info=0${go?"&autoplay=1":""}" title="TikTok: ${E(p.t)}" loading="lazy" allow="fullscreen; autoplay; encrypted-media" allowfullscreen></iframe>`;$("soTl").href="https://www.tiktok.com/@reedknappercfb/video/"+p.id;$("soTn").innerHTML=D.tt.slice(0,5).map((v,i)=>`<button type="button" data-tt="${i}" aria-pressed="${i===k}">${E(v.t)}</button>`).join("")}
function ig(){const p=D.ig;if(!p||!/^[\w-]{6,20}$/.test(p.id))return;const u=`https://www.instagram.com/${p.k==="p"?"p":"reel"}/${p.id}/`;$("soIp").innerHTML=`<iframe src="${u}embed/" title="Latest Instagram post" loading="lazy" allowfullscreen scrolling="no"></iframe>`;$("soIl").href=u}
const draw=()=>{xs();tt();ig()};
if(!$("soX"))return;if(ok(D))draw();
$("soTn").onclick=e=>{const b=e.target.closest("[data-tt]");if(!b)return;k=+b.dataset.tt;tt(1);const n=$("soTn").querySelector(`[data-tt="${k}"]`);if(n)n.focus({preventScroll:true})};
document.addEventListener("click",e=>{const a=e.target.closest("[data-pop]");if(!a||matchMedia("(pointer:coarse)").matches)return;const w=open(a.href,"_blank","popup,width=600,height=560,left="+Math.max(0,(screen.width-600)/2)+",top=120");if(w){e.preventDefault();w.opener=null}});
fetch("https://raw.githubusercontent.com/loveforthegamepod-oss/lftg-feed/data/files/social.json?t="+Math.floor(Date.now()/6e5)).then(r=>r.ok?r.json():null).then(d=>{if(ok(d)&&(!D||d.u>D.u)){D=d;k=0;draw()}}).catch(()=>{});
/* the YouTube button follows whichever episode is playing */
window.onYouTubeIframeAPIReady=()=>{try{const set=p=>{const v=p.getVideoData&&p.getVideoData();if(v&&/^[\w-]{11}$/.test(v.video_id||""))$("soY").href="https://www.youtube.com/watch?v="+v.video_id};new YT.Player("ytF",{events:{onReady:e=>set(e.target),onStateChange:e=>set(e.target)}})}catch(e){}};
const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.async=true;document.head.appendChild(s);
})();
