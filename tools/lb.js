/* ===== live board (Dec 22): one card per game, only changed cards are redrawn ===== */
(function(){if(typeof renderLiveBoard!=="function")return;
const BK={fanduel:"FanDuel",draftkings:"DraftKings",williamhill_us:"Caesars",caesars:"Caesars",bovada:"Bovada",hardrockbet:"Hard Rock",betmgm:"BetMGM",courtside:"Courtside",fanatics:"Fanatics",espnbet:"theScore",betrivers:"BetRivers",betonlineag:"BetOnline",lowvig:"LowVig",mybookieag:"MyBookie",ballybet:"Bally Bet",betparx:"betPARX",fliff:"Fliff",rebet:"ReBet"};
const pct=x=>Math.round(x*100)+"%",rk=v=>v==="Jump in"?0:v==="Watch"?1:2;let FIL="all",CARDS=new Map(),HTML=new Map(),ORD="",TOP="",WAIT=null;
const on=()=>{const v=$("v-live");return v&&v.classList.contains("on")};
const pill=v=>`<span class="pill p-${v==="Jump in"?"bb":v==="Watch"?"lean":"pass"}">${v}</span>`;
const mins=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4));return m<1?"just now":m+" min ago"};
/* best number for the side we're looking at, across the books in the last pull */
function best(id,kind,side,L){const v=LIVEL&&LIVEL.ip&&LIVEL.ip[id];if(!v||!Array.isArray(v[4])||Date.now()-v[3]*6e4>10*6e4)return "";let b=null,w=[];
  for(const [bk,h,t] of v[4]){const raw=kind==="sp"?h:t;if(raw==null)continue;const val=kind==="sp"?(side==="h"?+raw:-raw):+raw;const good=kind==="tt"&&side==="o"?-val:val;if(b==null||good>b.g){b={g:good,val};w=[bk]}else if(good===b.g)w.push(bk)}
  if(!b||w.length===v[4].length)return "";const cur=kind==="tt"&&side==="o"?-L:L;if(b.g<=cur)return "";const n=w.map(x=>BK[x]||x);
  return `<div class="lbBest">Best number: <b>${kind==="sp"?ln(b.val):(side==="o"?"Over ":"Under ")+b.val}</b> at ${esc(n.slice(0,2).join(", "))}${n.length>2?` +${n.length-2}`:""}</div>`}
/* 50% to 75% bar: the notch is the 60% a Jump in needs */
const meter=(p,v)=>`<div class="lbM ${v==="Jump in"?"go":v==="Watch"?"wa":""}" role="img" aria-label="${pct(p)} chance; a Jump in needs 60%"><i style="width:${Math.max(2,Math.min(100,(p-.5)*400)).toFixed(0)}%"></i><u></u></div>`;
function market(g,id,r,kind){const x=kind==="sp"?r.sp:r.tt,nm=kind==="sp"?"Spread":"Total";if(!x)return `<div class="lbK off"><div class="lbKh"><span>${nm}</span></div><p>${kind==="sp"?"No live spread posted right now.":"No live total posted right now."}</p></div>`;
  const L=kind==="sp"?Math.round(x.lineSide*2)/2:x.L,lab=kind==="sp"?`${esc(T(x.side==="h"?g.h:g.a).abbr)} ${ln(L)}`:`${x.side==="o"?"Over":"Under"} ${L}`,v=x.ver.v;
  const fair=kind==="sp"?lvSpS(g,r.fairHS):hfv(Math.round(r.FT*2)/2),why=v==="Watch"&&kind==="tt"&&x.side==="o"?"Overs are watch-only: they went 14-26 against real live lines in Weeks 11 and 12.":v==="Jump in"?`${snN(x.edge)} points of value at this number.`:String(x.ver.why||"").replace(/^\d+%: close\. /,"").replace(" more pts)"," more points)").replace(" or a stop.",".");
  return `<div class="lbK ${v==="Jump in"?"go":v==="Watch"?"wa":""}"><div class="lbKh"><span>${nm}</span>${pill(v)}</div><div class="lbL">${lab}</div><div class="lbF"><span>Fair <b>${esc(fair)}</b></span><span><b>${pct(x.p)}</b> to ${kind==="sp"?"cover":"hit"}</span></div>${meter(x.p,v)}${best(id,kind,x.side,L)}${why&&v!=="Pass"?`<p>${esc(why)}</p>`:""}${v!=="Pass"?`<button type="button" class="btn" data-lblog="${esc(id)}|${kind==="sp"?"spread":"total"}">Log this bet</button>`:""}</div>`}
const lvSpS=(g,hs)=>Math.abs(hs)<.25?"Pick'em":(hs<0?T(g.h).abbr:T(g.a).abbr)+" \u2212"+snN(hs);
function sit(g,id,F){const E=espnFresh()&&ESPNL.g[id],a=E&&!E.done&&E.sit;if(a&&a.pos)return{pos:a.pos===g.h?"h":a.pos===g.a?"a":"",dd:a.dd,rz:a.rz};const s=F.sit;return s&&s.pos&&!F.half?{pos:s.pos,dd:s.dd,rz:s.rz}:null}
function card(o){const {g,F,r,id}=o,ta=T(g.a),th=T(g.h),S0=sit(g,id,F),real=F.rt||F.cs==="espn",open=LVDDO.has(id);
  const row=(t,n,k)=>{const lose=k==="a"?F.as<F.hs:F.hs<F.as;return `<div class="lbT${lose?" lo":""}">${badge(n)}<b>${esc(t.abbr)}</b>${S0&&S0.pos===k?`<i class="lbPos" role="img" aria-label="has the ball"></i>`:""}<em>${+(k==="a"?F.as:F.hs)}</em></div>`};
  const clk=F.half?"Half":+F.q>=5?"OT":`Q${F.q} ${real?"":"~"}${F.clk}`;let more="";
  if(open){const t=document.createElement("template");t.innerHTML=lvDD(g,F,r);const st=t.content.querySelector(".lvsec");const N=[...r.warn,...r.notes].slice(0,4);
    more=`${st?st.outerHTML:""}<div class="lvsec"><div class="lvst">Projection</div><div class="mxnums"><span><b>Projected final</b>${esc(ta.abbr)} ${Math.round((r.FT-r.M)/2)} · ${esc(th.abbr)} ${Math.round((r.FT+r.M)/2)}</span><span><b>Our pregame line</b>${esc(favTxt(g,g.model))}</span><span><b>Pregame close</b>${esc(favTxt(g,lvBase(g).mk!=null?-lvBase(g).mk:g.mkt))}</span></div>${N.length?`<ul class="lbN">${N.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`:""}</div>`}
  return `<div class="lbS"><div class="lbSc">${row(ta,g.a,"a")}${row(th,g.h,"h")}</div><div class="lbCk"><b>${esc(clk)}</b>${S0&&S0.dd?`<span>${esc(S0.dd)}</span>${S0.rz?`<span class="lbRz">Red zone</span>`:""}`:""}</div></div>
   <div class="lbW"><div class="lbWb"><i style="width:${((1-r.pH)*100).toFixed(1)}%"></i><i></i></div><div class="lbWt"><span>${esc(ta.abbr)} ${pct(1-r.pH)}</span><span>Win chance</span><span>${pct(r.pH)} ${esc(th.abbr)}</span></div></div>
   <div class="lbKs">${market(g,id,r,"sp")}${market(g,id,r,"tt")}</div>
   ${r.block.length?`<p class="lbB">${esc(r.block[0])}</p>`:""}
   <details class="lvdd lbD" data-lvdd="${esc(id)}"${open?" open":""}><summary>Stats and projection</summary><div class="lbDb">${more}</div></details>
   <div class="lbA"><button type="button" class="btn" data-lvpick="${esc(id)}">Change the numbers</button><button type="button" class="btn" data-mxopen="${esc(id)}">Full matchup</button></div>`}
function status(rt,n){const lu=Math.max(LVFEED&&LVFEED.u?Date.parse(LVFEED.u):0,LVFEED&&LVFEED.lu||0);if(!n)return "";const old=lu&&Date.now()-lu>8*6e4;return `<span class="lbDot${old&&!rt?" old":""}"></span>${rt?"Scores live":"Scores"+(lu?" updated "+mins(lu):"")}${lu?` · lines updated ${mins(lu)}`:" · waiting for live lines"}${old?" <b>(running behind; check your book)</b>":""}`}
function next(){const N=allGames().filter(g=>!g.done&&g.model!=null&&Date.parse(g.k)>Date.now()-6e5&&!(LVFEED&&LVFEED.g&&LVFEED.g[g.id]&&LVFEED.g[g.id].done)).sort((a,b)=>Date.parse(a.k)-Date.parse(b.k)).slice(0,6);
  return `<div class="lbE"><b>No games on right now</b><span>Cards appear here at kickoff with the score, fair line and calls.</span></div>${N.length?`<h3 class="lbNh">Next up</h3><div class="lbNx">${N.map(g=>`<button type="button" data-mxopen="${esc(g.id)}">${badge(g.a)}<b>${esc(T(g.a).abbr)}</b><span>@</span>${badge(g.h)}<b>${esc(T(g.h).abbr)}</b><em>${esc(new Date(g.k).toLocaleString("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",minute:"2-digit"}))} ET</em><small>${esc(g.mkt!=null?favTxt(g,g.mkt):"No line yet")}${g.tot&&(g.tot.cur||g.tot.line)?` · ${hfs(g.tot.cur||g.tot.line)}`:""}</small></button>`).join("")}</div>`:""}`}
function draw(){const el=$("lvBoard");if(!el||!on())return;espnMerge();const by=new Map(allGames().map(g=>[String(g.id),g])),rows=[];
  for(const id in LVFEED&&LVFEED.g||{}){const F=LVFEED.g[id],g=by.get(id);if(!g||F.done||F.as==null)continue;const r=lvCalc(g,lvFeedState(F,{qbA:false,qbH:false,wx:false}));rows.push({id,g,F,r,b:Math.min(rk(r.sp&&r.sp.ver.v),rk(r.tt&&r.tt.ver.v))})}
  rows.sort((a,b)=>a.b-b.b||String(a.g.k).localeCompare(String(b.g.k))||a.id.localeCompare(b.id));
  if(!$("lbG")){el.innerHTML='<p class="small muted" id="lbSt"></p><div class="controls" id="lbF" role="group" aria-label="Filter live games" hidden></div><div id="lbG"></div>';CARDS.clear();HTML.clear();ORD="";TOP=""}
  const rt=espnFresh()&&Object.keys(ESPNL.g).length,st=status(rt,rows.length);if($("lbSt").innerHTML!==st)$("lbSt").innerHTML=st;$("lbSt").hidden=!st;
  const calls=rows.filter(x=>x.b<2),close=rows.filter(x=>Math.abs(x.F.as-x.F.hs)<=8);if(rows.length<4)FIL="all";
  const top=rows.length<4?"":[["all","All",rows.length],["calls","Calls",calls.length],["close","One score",close.length]].map(([k,n,c])=>`<button type="button" class="btn${FIL===k?" primary":""}" data-lbf="${k}" aria-pressed="${FIL===k}">${n} (${c})</button>`).join("");if(top!==TOP){TOP=top;$("lbF").innerHTML=top;$("lbF").hidden=!top}
  const G=$("lbG"),show=FIL==="calls"?calls:FIL==="close"?close:rows,cb=$("lvCalcBox");
  if(!show.length){CARDS.clear();HTML.clear();ORD="";const h=rows.length?`<div class="lbE"><b>${FIL==="calls"?"No calls right now":"No one-score games right now"}</b><span>Most live lines are fair, so calls are rare.</span></div>`:next();if(G.dataset.e!==h){G.dataset.e=h;G.className="";G.innerHTML=h}return}
  if(G.dataset.e){delete G.dataset.e;G.innerHTML=""}G.className="lbG"+(show.length===1?" one":"");const keep=new Set();
  for(const x of show){keep.add(x.id);let c=CARDS.get(x.id);if(!c){c=document.createElement("article");c.className="lbC";c.setAttribute("aria-label",x.g.a+" at "+x.g.h);c.style.setProperty("--a",T(x.g.a).c1||"#456");c.style.setProperty("--h",T(x.g.h).c1||"#654");CARDS.set(x.id,c)}
    const h=card(x);if(HTML.get(x.id)!==h){const sk=x.F.as+"-"+x.F.hs,f=c.contains(document.activeElement)?document.activeElement:null,sel=f&&(f.dataset.lblog?`[data-lblog="${f.dataset.lblog}"]`:f.dataset.lvpick?"[data-lvpick]":f.dataset.mxopen?"[data-mxopen]":f.tagName==="SUMMARY"?"summary":"");c.innerHTML=h;HTML.set(x.id,h);if(sel){const q=c.querySelector(sel);if(q)q.focus({preventScroll:true})}
      if(c.dataset.sk&&c.dataset.sk!==sk){c.classList.remove("hit");void c.offsetWidth;c.classList.add("hit")}c.dataset.sk=sk}c.classList.toggle("call",x.b===0)}
  for(const [k,c] of CARDS)if(!keep.has(k)){c.remove();CARDS.delete(k);HTML.delete(k)}
  const ord=show.map(x=>x.id).join();if(ord!==ORD||G.children.length!==show.length){ORD=ord;show.forEach((x,i)=>{const c=CARDS.get(x.id);if(G.children[i]!==c)G.insertBefore(c,G.children[i]||null)})}}
/* several feeds can land together: draw once */
window.renderLiveBoard=renderLiveBoard=function(){if(WAIT||!on())return;WAIT=requestAnimationFrame(()=>{WAIT=null;try{draw()}catch(e){console.log(e)}})};
document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.classList&&d.classList.contains("lbD")){const b=d.querySelector(".lbDb");if(d.open&&b&&!b.firstChild)renderLiveBoard()}},true);
setInterval(()=>{if(!document.hidden&&on())renderLiveBoard()},20e3);document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderLiveBoard()});
const box=()=>{const b=$("lvCalcBox");if(b)b.open=true};
$("v-live").addEventListener("click",e=>{const f=e.target.closest("[data-lbf]");if(f){FIL=f.dataset.lbf;draw();const b=document.querySelector(`[data-lbf="${FIL}"]`);if(b)b.focus({preventScroll:true});return}
  if(e.target.closest("[data-lvpick]"))box();
  const l=e.target.closest("[data-lblog]");if(l){const [id,t]=l.dataset.lblog.split("|");LV.gid=id;lvState(id).auto=true;$("lvCalc").dataset.gid="";renderLive();const b=document.querySelector(`#lvOut [data-lvlog="${t}"]`);if(b){b.click();l.disabled=true;l.textContent="Logged"}}},true);
window.LBD={draw};renderLiveBoard()})();
