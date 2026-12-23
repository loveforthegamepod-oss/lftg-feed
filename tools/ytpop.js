/* small corner player with the newest full episode. Closing it keeps it away for a day. */
;(function(){try{if(Date.now()-(+localStorage.getItem("rk_ytx")||0)<864e5)return}catch(e){}
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches,home=document.getElementById("watch");let P=null,box=null,seen=false;
const url=()=>{try{const v=P&&P.getVideoData&&P.getVideoData();if(v&&/^[\w-]{11}$/.test(v.video_id||""))return ["https://www.youtube.com/watch?v="+v.video_id,v.title]}catch(e){}return null};
const sync=()=>{const u=url();if(!u||!box)return;box.querySelector(".ypW").href=u[0];if(u[1])box.querySelector(".ypT").textContent=u[1]};
const ready=()=>{if(P||!box)return;try{P=new YT.Player("ypF",{events:{onReady:sync,onStateChange:sync}})}catch(e){}};
const close=()=>{try{localStorage.setItem("rk_ytx",Date.now())}catch(e){}box.remove();box=null;P=null};
function show(){if(box||document.querySelector("dialog[open]"))return setTimeout(show,4000);if(home&&seen)return setTimeout(show,2500);
box=document.createElement("aside");box.id="ypop";box.setAttribute("aria-label","Latest video");box.innerHTML='<div class="ypH"><b>Latest video</b><button type="button" aria-label="Close video">×</button></div><div class="ypV"><iframe id="ypF" src="https://www.youtube.com/embed/videoseries?list=UULFAYbQep6DZ0fQqhTM31rjUQ&enablejsapi=1&mute=1&playsinline=1&rel=0'+(calm?"":"&autoplay=1")+'&origin='+encodeURIComponent(location.origin)+'" title="Latest video from Reed Knapper" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><a class="ypW" href="https://www.youtube.com/@ReedKnapperCFB/videos" target="_blank" rel="noopener"><span class="ypT">Reed Knapper on YouTube</span><span class="ypB">Watch the full video</span></a>';
document.body.appendChild(box);box.querySelector("button").onclick=close;box.querySelector(".ypW").addEventListener("click",()=>{try{P&&P.pauseVideo()}catch(e){}});requestAnimationFrame(()=>box&&box.classList.add("on"));
if(window.YT&&YT.Player)ready();else{const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{if(old)old();ready()};if(!document.querySelector('script[src*="youtube.com/iframe_api"]')){const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";document.head.appendChild(s)}}}
/* on the home page it steps aside while the big player is on screen */
if(home&&window.IntersectionObserver)new IntersectionObserver(E=>{seen=E.some(e=>e.isIntersecting);if(!box)return;box.classList.toggle("on",!seen);try{if(P)seen?P.pauseVideo():calm||P.playVideo()}catch(e){}}).observe(home.querySelector(".ytbox")||home);
setTimeout(show,3500)})();
