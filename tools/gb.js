/* ===== Game blocks + matchup simulator (Dec 22, 2026): Board and Games show one click-to-open block per game under each date ===== */
(function(){
const OPEN=new Set(),TAB={},SIMS={},ADJ={};
const gid=x=>String(x.id||x.a+"|"+x.h);
const DAY=k=>{const t=Date.parse(k);return isNaN(t)?"Time TBA":new Date(t).toLocaleDateString("en-US",{timeZone:"America/New_York",weekday:"long",month:"short",day:"numeric"})};
const TIME=k=>{const t=Date.parse(k);if(isNaN(t))return "Time TBA";const s=new Date(t).toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit"});return /^12:00 AM/.test(s)?"Time TBA":s+" ET"};
const col=t=>{const x=T(t);let c=x.c1;try{if(lum(c)<.15){const n=[1,3,5].map(i=>parseInt(c.substr(i,2),16));const m=Math.max(...n);if(m>60)c="#"+n.map(v=>Math.min(255,Math.round(v*235/m)).toString(16).padStart(2,"0")).join("");else c=x.c2;for(const k of [.2,.35])if(lum(c)<.15)c=shade(c,k)}}catch(e){}return c};
const cols=(a,h)=>{let x=col(a),y=col(h);const p=c=>[1,3,5].map(i=>parseInt(String(c).substr(i,2),16)||0);const A=p(x),B=p(y);if(Math.abs(A[0]-B[0])+Math.abs(A[1]-B[1])+Math.abs(A[2]-B[2])<90)x="#c9d1d9";return[x,y]};
const shortBowl=b=>String(b||"").replace(/^College Football Playoff /,"CFP ").replace(/ at the /," · ").replace(/First Round Game/,"First Round");
const nick=(t,m)=>{const v=hfv(m);return +v===0?"Pick'em":`${T(t).abbr} −${v}`};
const sline=(g,m)=>m==null?"—":nick(m>0?g.a:g.h,m);

/* ---------- one block ---------- */
function shell(key,g,o){const [c1,c2]=cols(g.a,g.h);
  return `<article class="gb" data-gb="${esc(key)}" style="--gc1:${c1};--gc2:${c2}"><button type="button" class="gbh"${FULL&&key.startsWith("games|")?"":' aria-expanded="false"'}><span class="gbTop"><span>${o.when}</span><span class="gbTags">${o.tags||""}</span></span>${o.bowl?`<span class="gbBowl">${esc(shortBowl(o.bowl))}</span>`:""}${o.rows}${o.foot||""}<span class="gbGo"><span class="gbo">${o.go}</span><span class="gbx">Close</span><i></i></span></button><div class="gbp" hidden></div></article>`}
function teamRow(t,rec,right,cls){return `<span class="gbT ${cls||""}">${badge(t)}<span class="nm">${esc(t)}${rec?`<small>${esc(rec)}</small>`:""}</span>${right}</span>`}
function card(g,mode){const e=(()=>{try{return espnFresh()&&ESPNL.g[String(g.id)]}catch(x){return null}})()||null;const f=g.final||{};
  const fin=!!g.done||!!(e&&e.done),live=!fin&&!!e;const as=g.done?f.ap:e?e.as:null,hs=g.done?f.hp:e?e.hs:null;
  const wa=mxWP(g);const A=g.as||[],H=g.hs||[];
  const right=(sc,p)=>fin||live?`<span class="sc">${sc??""}</span>`:p==null?"<span></span>":`<span class="wp">${Math.round(p*100)}%</span>`;
  const st=(x,y,p)=>fin?(+x>+y?"win":"lose"):live||p==null?"":p>=.5?"win":"lose0";
  const tags=[];if(fin)tags.push('<span class="pill p-final">Final</span>');
  else{const pl=(t,x)=>`<span class="pill p-${tierCls[t]||"pass"}">${esc((t==="Best Bet"?"Reed’s Pick":t)+(x?" · "+x:""))}</span>`;if(g.tier&&g.tier!=="Pass")tags.push(pl(g.tier,g.pick?T(g.pick).abbr+" "+ln(g.line):""));if(g.tot&&g.tot.tier&&g.tot.tier!=="Pass")tags.push(pl(g.tot.tier,(g.tot.side||"")+" "+(g.tot.line??"")));if(g.ups&&g.ups.tier&&(bf==="ups"||g.ups.tier!=="On the radar")&&mode==="board")tags.push(upTag(g.ups.tier))}
  const rows=teamRow(g.a,A[2],right(as,wa),st(as,hs,wa))+teamRow(g.h,H[2],right(hs,wa==null?null:1-wa),st(hs,as,wa==null?null:1-wa));
  let foot="";
  if(mode==="board"){foot=`<span class="gbN"><span><b>RKR line</b>${esc(sline(g,g.model))}</span><span><b>Market</b>${esc(sline(g,g.mkt))}</span>${g.tot?`<span><b>Total</b>${hfv(g.tot.model)}${g.tot.cur!=null?` vs ${hfs(g.tot.cur)}`:""}</span>`:"<span></span>"}</span>`}
  else{const tp=(g.tp||[])[0];foot=tp?`<span class="gbTp">${esc(tp)}</span>`:`<span class="gbN"><span><b>RKR line</b>${esc(sline(g,g.model))}</span><span><b>Market</b>${esc(sline(g,g.mkt))}</span><span></span></span>`}
  const when=live?liveTag(g):esc(TIME(g.k))+(g.n&&!g.bowl?" · neutral":"");const rv=rivOf(g.a,g.h)?rivTag(g.a,g.h):"";
  return shell(mode+"|"+gid(g),g,{when,tags:rv+tags.join(""),bowl:g.bowl,rows,foot,go:FULL&&mode==="games"?"Full matchup":fin?"Box score &amp; insight":"Insight &amp; simulator"})}

/* ---------- lists under dates ---------- */
function grouped(L,html){let out="",d=null,buf=[];const flush=()=>{if(buf.length)out+=`<div class="gbDay"><b>${esc(d)}</b><span>${buf.length} game${buf.length===1?"":"s"}</span></div><div class="gbGrid">${buf.join("")}</div>`;buf=[]};
  const today=DAY(new Date().toISOString());for(const g of L){let x=DAY(g.k);if(x===today)x="Today · "+x;if(x!==d){flush();d=x}buf.push(html(g))}flush();return out}
function put(el,key,html){el.classList.add("gbList");if(el._gbk===html&&el.querySelector(".gb")&&el.id!=="ppList")return;if(el.id==="ppList"){const sig=html+Object.values(PROW).join("");if(el._ps===sig&&el.querySelector(".gb"))return;el._ps=sig}el._gbk=html;el.innerHTML=html;el.querySelectorAll(".gb").forEach(b=>{if(OPEN.has(b.dataset.gb))show(b,true)})}
const isFin=g=>{if(g.done)return true;try{const e=espnFresh()&&ESPNL.g[String(g.id)];return !!(e&&e.done)}catch(x){return false}};
function split(L,mode){const t=g=>{const x=Date.parse(g.k);return isNaN(x)?Infinity:x};const nm=(x,y)=>String(x.a).localeCompare(String(y.a));
  const up=L.filter(g=>!isFin(g)).sort((x,y)=>(t(x)-t(y))||nm(x,y));const fd=g=>DAY(g.k);
  const fin=L.filter(isFin).sort((x,y)=>fd(x)===fd(y)?(t(x)-t(y))||nm(x,y):t(y)-t(x));
  const h=g=>card(g,mode);return grouped(up,h)+(fin.length?(up.length?'<h2 class="gbSec">Final scores</h2>':"")+grouped(fin,h):"")}
const hit=(g,q)=>!q||(g.a+" "+g.h+" "+(g.bowl||"")).toLowerCase().includes(q);
function board(){const q=$("boardQ").value.trim().toLowerCase();const tt=g=>g.tot&&g.tot.tier;
  const L=games().filter(g=>hit(g,q)).filter(g=>bf==="all"?true:bf==="final"?isFin(g):isFin(g)?false:bf==="ups"?!!g.ups:bf==="bb"?(g.tier==="Best Bet"||tt(g)==="Best Bet"):bf==="lean"?(g.tier==="Lean"||tt(g)==="Lean"):bf==="tot"?!!(g.tot&&((tt(g)&&tt(g)!=="Pass")||Math.abs(+g.tot.edge||0)>=3)):true);
  const none=q?"No games match that search.":{bb:"No Reed’s Picks on the board right now.",lean:"No leans on the board right now.",ups:"No upset spots flagged right now.",tot:"No totals where the model is 3+ points off the market.",final:"No finals yet."}[bf]||"No games on the board.";
  put($("boardList"),"board",split(L,"board")||`<div class="status">${none}</div>`)}
function list(){const q=$("muQ").value.trim().toLowerCase();put($("muList"),"games",split(games().filter(g=>hit(g,q)),"games")||'<div class="status">No games match that search.</div>')}
/* ---------- player props: one block per game ---------- */
const PROW={};
function propGame(p){return allGames().find(g=>String(g.id)===String(p[0]))||{id:p[0],a:p[2],h:p[1],k:null,model:null,as:[],hs:[]}}
const propOpen=p=>{const g=propGame(p);return !isFin(g)&&!(g.k&&Date.parse(g.k)<Date.now())};
const isPlay=b=>!!b&&(b.e.tier==="Strong"||b.e.tier==="Lean");
function props(el,items,row,hasLines){const by=new Map();for(const it of items){if(!by.has(it.x.gi))by.set(it.x.gi,[]);by.get(it.x.gi).push(it)}
  const L=[...by].map(([gi,v])=>({p:PP.g[gi],v,g:propGame(PP.g[gi])})).sort((x,y)=>(Date.parse(x.g.k)||9e15)-(Date.parse(y.g.k)||9e15));const fo=o=>o==null?"":(+o>0?"+"+o:String(o).replace("-","−"));
  const best=items.filter(i=>isPlay(i.best)).sort((x,y)=>ppSc(y.best.e)-ppSc(x.best.e));
  const top=best.length?`<h2 class="gbSec" style="margin:18px 0 8px">Best plays right now</h2><div class="gbPl">${best.slice(0,6).map(row).join("")}</div>`:"";
  const M=new Map(L.map(x=>[x.g,x]));
  const html=grouped(L.map(x=>x.g),g=>{const {v,p}=M.get(g);const key="prop|"+p[0];const pl=v.filter(i=>isPlay(i.best)).sort((x,y)=>ppSc(y.best.e)-ppSc(x.best.e));const nl=v.filter(i=>i.best).length;
    const side=t=>{const r=v.filter(i=>i.x.team===t);return `<div><div class="mxtn" style="margin:4px 0 2px">${badge(t)}<b>${esc(t)}</b></div>${r.map(row).join("")||'<p class="small muted">No players match.</p>'}</div>`};
    PROW[key]=`<div class="gbPr">${side(g.a)}${side(g.h)}</div>`;
    const sp=+p[3],tt=+p[4],pts=h=>`<span class="wp">proj ${Math.round((tt+(h?-sp:sp))/2)} pts</span>`;const b=pl[0]&&pl[0].best;
    const foot=b?`${pl.length} play${pl.length===1?"":"s"}. Best: ${esc(pl[0].x.name)} ${b.mk==="atd"?"anytime TD":esc(b.e.side.toLowerCase())+" "+b.b[0]+" "+PMK[b.mk][0].toLowerCase()} (${fo(b.e.side==="Under"?b.b[2]:b.b[1])})`:nl?"No edges against the books right now. Projections inside.":"Book lines aren't posted yet. Projections inside.";
    return shell(key,g,{when:esc(TIME(g.k)),tags:b?`<span class="pill p-${b.e.tier==="Strong"?"strong":"lean"}">${pl.length} play${pl.length===1?"":"s"}</span>`:"",bowl:g.bowl,rows:teamRow(g.a,(g.as||[])[2],pts(0))+teamRow(g.h,(g.hs||[])[2],pts(1)),foot:`<span class="gbTp">${foot}</span>`,go:`${v.length} players`})});
  put(el,"props",top+(html?`<h2 class="gbSec" style="margin:26px 0 -10px">By game</h2>${html}`:'<div class="status">No players match.</div>'))}

/* past / future weeks (ESPN scoreboard rows); d = the model's saved game when there is one */
function arc(g,d,x){const key="arc|"+g.eid;ARC[key]={eid:g.eid,id:d&&d.model!=null?gid(d):null};const pre=g.state==="pre";const sc=v=>pre?"<span></span>":`<span class="sc">${v??""}</span>`;
  const w=(p,q)=>g.done?(+p>+q?"win":"lose"):"";
  return shell(key,g,{when:pre?esc(TIME(g.k)):g.done?esc(TIME(g.k)):`<span class="pill p-live">${esc(g.det||"Live")}</span>`,tags:x.riv+(g.done?'<span class="pill p-final">Final</span>':"")+(x.bets||""),rows:teamRow(g.a,"",sc(g.ap),w(g.ap,g.hp))+teamRow(g.h,"",sc(g.hp),w(g.hp,g.ap)),foot:x.meta.length?`<span class="gbTp">${x.meta.join(" · ")}</span>`:"",go:pre?"Details":"Box score"})}
const ARC={};
function arcList(L,html){return grouped(L,html)}

/* ---------- the open panel ---------- */
function tabsFor(key){const [m]=key.split("|");if(m==="prop"){const g=findGame(key.slice(5));return g&&g.model!=null?[["pr","Props"],["mu","Matchup"],["sim","Simulator"]]:[["pr","Props"]]}if(m==="arc"){const a=ARC[key];return a&&a.id?[["box","Box score"],["sim","Simulator"]]:[["box","Box score"]]}
  const g=findGame(key.slice(m.length+1));return g&&g.final?[["ov","Box score"],["mu","Matchup"],["sim","Simulator"]]:[["ov","Overview"],["mu","Matchup"],["pl","Players"],["sim","Simulator"]]}
function sharable(key){if(!window.APPX)return null;const m=key.split("|")[0];const g=m==="arc"?(ARC[key]&&ARC[key].id?findGame(ARC[key].id):null):findGame(key.slice(m.length+1));return g&&(g.model!=null||g.final)?gid(g):null}
function show(b,keep){const key=b.dataset.gb;OPEN.add(key);b.classList.add("open");b.querySelector(".gbh").setAttribute("aria-expanded","true");const p=b.querySelector(".gbp");p.hidden=false;const tb=tabsFor(key);let t=TAB[key];if(!tb.some(x=>x[0]===t))t=tb[0][0];
  const sg=sharable(key);p.innerHTML=(tb.length>1||sg?`<div class="gbTabs" role="tablist">${tb.length>1?tb.map(([k,n])=>`<button type="button" role="tab" data-gbt="${k}" aria-selected="${k===t}">${n}</button>`).join(""):""}${sg?`<button type="button" class="gbShare" data-gbshare="${esc(sg)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4M6 11H5v9h14v-9h-1"/></svg>Share</button>`:""}</div>`:"")+'<div class="gbC"></div>';fill(b,t);
  if(!keep)setTimeout(()=>{const r=b.getBoundingClientRect();if(r.top<165||r.top>innerHeight*.5)window.scrollTo({top:scrollY+r.top-172,behavior:RM()?"auto":"smooth"})},60)}
function hide(b){OPEN.delete(b.dataset.gb);b.classList.remove("open");b.querySelector(".gbh").setAttribute("aria-expanded","false");const p=b.querySelector(".gbp");p.hidden=true;p.innerHTML=""}
function wait(b,t,ok){let n=0;const iv=setInterval(()=>{if(!b.isConnected||!b.classList.contains("open")||cur(b)!==t||++n>30)return clearInterval(iv);if(ok()){clearInterval(iv);fill(b,t)}},300)}
const cur=b=>{const s=b.querySelector('.gbTabs [aria-selected="true"]');return s?s.dataset.gbt:tabsFor(b.dataset.gb)[0][0]};
function fill(b,t){const key=b.dataset.gb,m=key.split("|")[0],c=b.querySelector(".gbC");if(!c)return;
  if(m==="arc"){const a=ARC[key];if(t==="sim"){simUI(c,findGame(a.id));return}const x=document.createElement("div");x.className="bx";x.hidden=true;c.innerHTML="";c.appendChild(x);wkBox(a.eid,x);return}
  if(t==="pr"){c.innerHTML=PROW[key]||"";return}
  const g=findGame(key.slice(m.length+1));if(!g){c.innerHTML='<p class="muted">This game isn\'t loaded right now.</p>';return}
  const props=()=>{if(!PPL)loadProps();return !!PP};
  if(t==="ov"){const had=!!PP;const old=c.querySelector(".clip");c.innerHTML=(g.final||g.done?"":'<div class="clipS"></div>')+(window.APPX?APPX.pickRow(g):"")+mxBody(g);const cs=c.querySelector(".clipS");if(cs){if(old)cs.replaceWith(old);else if(window.CLIP)CLIP.mount(cs,g)}if(!had&&!g.final){props();wait(b,"ov",()=>!!PP)}}
  else if(t==="mu"){c.innerHTML=muCmp(g)+muBreakdown(g)+((g.tp||[]).length?`<h3 style="margin-top:14px">Talking points</h3><ul class="tp">${g.tp.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")+`<div style="margin-top:14px"><button type="button" class="btn" data-mxopen="${esc(gid(g))}">Open full matchup page</button></div>`}
  else if(t==="pl"){if(!D2||D2.loading)d2Load();const rdy=()=>!!PP&&!!D2&&!D2.loading;props();c.innerHTML=muPlayers(g);if(!rdy())wait(b,"pl",rdy)}
  else if(t==="sim")simUI(c,g)}
/* on the Games page a tap goes straight to the full matchup; the phone's back button returns to the same spot in the list */
const FULL=typeof REEDBRAND!=="undefined"&&REEDBRAND;let muY=0;
function closeMu(){const d=$("muDetail");if(!d||d.hidden)return;d.hidden=true;$("muIndex").hidden=false;renderMuList();requestAnimationFrame(()=>scrollTo({top:muY,behavior:"instant"}))}
if(FULL){addEventListener("popstate",()=>{if(!(history.state&&history.state.mu)&&location.hash==="#matchups")closeMu()});document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#muBack")&&history.state&&history.state.mu){e.preventDefault();e.stopImmediatePropagation();history.back()}},true)}
document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest(".gbh");if(x&&FULL&&x.closest("#muList")){muY=scrollY;history.pushState({mu:1},"",location.href);openMatchup(x.parentElement.dataset.gb.slice(6));scrollTo({top:0,behavior:"instant"});return}if(x){const b=x.parentElement;b.classList.contains("open")?hide(b):show(b);return}
  const t=e.target.closest&&e.target.closest("[data-gbt]");if(t){const b=t.closest(".gb");TAB[b.dataset.gb]=t.dataset.gbt;b.querySelectorAll("[data-gbt]").forEach(y=>y.setAttribute("aria-selected",y===t?"true":"false"));fill(b,t.dataset.gbt)}});

/* ---------- simulator ----------
   Winning margin ~ N(RKR line, the site's own win-chance spread wpSig) and total ~ N(RKR total, 14.5), then each result is moved to a nearby real football score
   (weights = how often each score and margin shows up in 3,778 games from 2026), never changing who won, so win % matches the site's win chance. */
const WS=[1.2,.02,.11,1.36,.02,.04,1.18,3.95,.19,.45,1.78,.08,.33,1.43,2.88,.28,.73,1.7,.22,.47,1.64,1.98,.43,.78,1.73,.28,.61,1.49,1.91,.36,.79,1.77,.3,.49,1.72,1.88,.38,.7,1.62,.26,.48,1.69,2.06,.44,.92,1.45,.28,.42,1.43,2.18,.28,.82,1.52,.21,.53,1.37,2.09,.54,.64,1.89,.15,.47,1.62,1.77,.43,.91,1.55,.17,.43,1.37,1.77];
const WM=[0,.99,.6,1.97,.87,.54,.92,2.09,.75,.42,1.43,.74,.41,.87,1.94,.73,.57,1.26,.98,.68,.69,2.08,.66,.76,1.35,.74,.64,1.07,2.2,.7,.56,1.21,.71,.52,1.48,2.01,.71,.57,1.42,.64,.46,.81,1.89];
const KD=[1,.88,.61,.32];
function rng(seed){let a=0;for(const ch of String(seed))a=(a*31+ch.charCodeAt(0))>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gs(r){let u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())}
function means(g,adj){const mu=-(typeof isPS==="function"&&isPS(g)?projH(g):+g.model)+((adj&&adj.m)||0);let tot=+(g.tot&&g.tot.model);if(!tot)tot=+(g.tot&&g.tot.cur)||52;return{mu,tot:Math.max(20,tot+((adj&&adj.t)||0)),sd:wpSig(g)}}
function one(M,r){const mg=M.mu+M.sd*gs(r);const tt=Math.max(Math.abs(mg)+3,M.tot+14.5*gs(r));const H=Math.max(0,Math.round((tt+mg)/2)),A=Math.max(0,Math.round((tt-mg)/2));const s=mg>=0?1:-1;
  const C=[];let sum=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const h=H+i,a=A+j;if(h<0||a<0||(h-a)*s<=0)continue;const w=(WS[h]??1)*(WS[a]??1)*(WM[Math.abs(h-a)]??1)*KD[Math.abs(i)]*KD[Math.abs(j)];sum+=w;C.push([h,a,w])}
  let x=r()*sum;for(const c of C){x-=c[2];if(x<=0)return[c[0],c[1]]}return s>0?[Math.max(H,A+1),A]:[H,Math.max(A,H+1)]}
/* players: the site's prop projections when posted, else recent per-game averages from the depth chart */
function roster(g){const out=[];const K={QB:["py","pass yds",.45,.24],RB:["ry","rush yds",.4,.4],WR:["recy","rec yds",.5,.5]};let P=[];try{const gi=PP&&PP.g?PP.g.findIndex(x=>String(x[0])===String(g.id)):-1;if(gi>=0)P=ppPlayers().filter(x=>x.gi===gi&&!/^(Out|Doubtful)/.test(x.inj||""))}catch(e){}
  for(const t of [g.a,g.h])for(const [pos,slot] of [["QB","QB"],["RB","RB"],["WR","WR1"]]){const [mk,un,w,sd]=K[pos];const L=P.filter(x=>x.team===t&&x.pos===pos&&x.m[mk]!=null).sort((x,y)=>y.m[mk]-x.m[mk]);
    if(L[0]){out.push({n:L[0].name,t,pos,un,w,sd,avg:ppAdj(mk,L[0].m[mk]),src:1});continue}
    try{const s=window.SIMVID&&SIMVID.starter&&SIMVID.starter(t,slot,pos);if(s)out.push({n:s.n,t,pos,un,w,sd,avg:s.szn!=null?.4*s.avg+.6*s.szn:s.avg})}catch(e){}}return out}
const yds=(p,f,r)=>{const y=Math.max(0,Math.round(p.avg*(1-p.w+p.w*f)*Math.exp(p.sd*gs(r)-p.sd*p.sd/2))),c=p.pos==="QB"?400:p.pos==="RB"?190:180;return y>c?Math.round(c+(y-c)*.4):y};
function run(g,N,adj,seed){const M=means(g,adj),r=rng(seed);const pH=Math.max(7,(M.tot+M.mu)/2),pA=Math.max(7,(M.tot-M.mu)/2);const R={N,hw:0,sh:0,sa:0,one:0,cov:0,covP:0,ov:0,ovP:0,bins:{},top:{},pl:roster(g).map(p=>Object.assign({y:0,c:0,cut:p.pos==="QB"?300:100},p))};
  const mk=g.mkt!=null?+g.mkt:null,tl=g.tot&&g.tot.cur!=null?+g.tot.cur:null;
  for(let i=0;i<N;i++){const [h,a]=one(M,r);const m=h-a;if(m>0)R.hw++;R.sh+=h;R.sa+=a;if(Math.abs(m)<=8)R.one++;if(mk!=null){const c=m+mk;if(c>0)R.cov++;else if(c===0)R.covP++}if(tl!=null){if(h+a>tl)R.ov++;else if(h+a===tl)R.ovP++}
    const b=Math.max(-10,Math.min(9,Math.floor(m/4)));R.bins[b]=(R.bins[b]||0)+1;const k=a+"-"+h;R.top[k]=(R.top[k]||0)+1;for(const p of R.pl){const y=yds(p,Math.max(.35,Math.min(1.9,p.t===g.h?h/pH:a/pA)),r);p.y+=y;if(y>=p.cut)p.c++}}
  R.top=Object.entries(R.top).sort((x,y)=>y[1]-x[1]).slice(0,5);R.mk=mk;R.tl=tl;return R}
/* one play-it-out game: split each score into real scoring plays and drop them on the clock */
function parts(s,r){const best=[];for(let td=0;td*6<=s;td++)for(let fg=0;td*6+fg*3<=s;fg++)for(let sf=0;sf<=1;sf++){const x=s-td*6-fg*3-sf*2;if(x<0||x>td*2)continue;const two=Math.max(0,x-td),pat=x-2*two;if(pat<0||two+pat>td)continue;best.push([td,fg,sf,pat,two,Math.exp(-(td-pat-two)*2.2-two*1.6-sf*4-Math.abs(fg-s/16)*1.3)])}
  let t=best.reduce((q,b)=>q+b[5],0)*r();const c=best.find(b=>(t-=b[5])<=0)||best[0];if(!c)return[];const out=[];for(let i=0;i<c[0];i++)out.push(i<c[4]?["Touchdown + 2-pt",8]:i<c[4]+c[3]?["Touchdown",7]:["Touchdown, no extra point",6]);for(let i=0;i<c[1];i++)out.push(["Field goal",3]);for(let i=0;i<c[2];i++)out.push(["Safety",2]);return out}
function oneGame(g,adj){const M=means(g,adj),r=rng(Math.random()+"|"+Date.now());const [h,a]=one(M,r);const ev=[];for(const [t,s] of [[g.a,a],[g.h,h]])for(const [n,p] of parts(s,r)){const u=r();const q=u<.21?0:u<.52?1:u<.73?2:3;ev.push({t,n,p,u:Math.min(.999,(q+r())/4)})}
  ev.sort((x,y)=>x.u-y.u);const gap=Math.min(170,2700/Math.max(1,ev.length));ev.forEach((e,i)=>{e.at=Math.floor(90+i*gap+e.u*(3480-ev.length*gap))});const Q=[[0,0,0,0],[0,0,0,0]];let A=0,H=0;for(const e of ev){const q=Math.floor(e.at/900);if(e.t===g.a){A+=e.p;Q[0][q]+=e.p}else{H+=e.p;Q[1][q]+=e.p}e.s=`${A}–${H}`;const l=900-e.at%900;e.c=`Q${q+1} ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`}
  const pH=Math.max(7,(M.tot+M.mu)/2),pA=Math.max(7,(M.tot-M.mu)/2);const pl=roster(g).map(p=>({n:p.n,t:p.t,un:p.un,y:yds(p,Math.max(.35,Math.min(1.9,p.t===g.h?h/pH:a/pA)),r)}));return{h,a,ev,Q,pl}}

function hist(g,R,f,w0){const [ca,ch]=cols(g.a,g.h);const W=Math.max(300,Math.min(860,w0||640)),Hh=170,b0=140,bw=W/20;const mx=Math.max(...Object.values(R.bins),1);let s="";for(let b=-10;b<=9;b++){const n=R.bins[b]||0,h=Math.max(n?2:0,n/mx*112);s+=`<rect x="${(b+10)*bw+2}" y="${b0-h}" width="${bw-4}" height="${h}" rx="3" fill="${b<0?ca:ch}"><title>${(100*n/R.N).toFixed(1)}% of sims</title></rect>`}
  const X=m=>Math.max(6,Math.min(W-6,(m/4+10)*bw));const mark=(m,l,y,c)=>`<line x1="${X(m)}" x2="${X(m)}" y1="${y+4}" y2="${b0}" stroke="${c}" stroke-width="2" stroke-dasharray="4 3"/><text x="${X(m)}" y="${y}" text-anchor="${X(m)<70?"start":X(m)>W-70?"end":"middle"}" style="fill:${c}">${l}</text>`;
  s+=`<line x1="0" x2="${W}" y1="${b0}" y2="${b0}" stroke="var(--line)"/>`;if(R.mk!=null)s+=mark(-R.mk,"Market",24,"#e6edf3");if(f&&f.hp!=null)s+=mark(f.hp-f.ap,"Actual",11,"#ffd76a");
  const ab=esc(T(g.a).abbr),hb=esc(T(g.h).abbr);s+=(W<520?[[-24,ab+" by 24"],[0,"Even"],[24,hb+" by 24"]]:[[-28,ab+" by 28"],[-14,ab+" by 14"],[0,"Even"],[14,hb+" by 14"],[28,hb+" by 28"]]).map(([m,l])=>`<text x="${X(m)}" y="${b0+18}" text-anchor="middle">${l}</text>`).join("");
  return `<svg class="gsH" style="max-width:${W}px" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Winning margin across ${R.N} simulations">${s}</svg>`}
function resHTML(g,R,w0){const pc=(n,d)=>Math.round(100*n/(d||R.N));const [ca,ch]=cols(g.a,g.h);const ph=100*R.hw/R.N,pa=100-ph;const ta=T(g.a).abbr,th=T(g.h).abbr;const f=g.final;
  const tl=[];tl.push([`${Math.round(R.sa/R.N)}–${Math.round(R.sh/R.N)}`,`Average score, ${ta}–${th}`]);
  if(R.mk!=null&&Math.round(Math.abs(R.mk)*2)){const hf=R.mk<0,cv=hf?R.cov:R.N-R.cov-R.covP;tl.push([pc(cv,R.N-R.covP)+"%",`${hf?th:ta} covers −${hfv(R.mk)}`]);const dg=hf?R.N-R.hw:R.hw;tl.push([pc(dg)+"%",`${hf?ta:th} wins as the underdog`])}
  if(R.tl!=null)tl.push([pc(R.ov,R.N-R.ovP)+"%",`Over ${hfs(R.tl)} total points`]);tl.push([pc(R.one)+"%","One-score game (8 or less)"]);
  let act="";if(f&&f.hp!=null){const w=f.hp>f.ap;act=`<p class="small muted" style="margin:0 0 10px">Actual final: ${esc(g.a)} ${f.ap}, ${esc(g.h)} ${f.hp}. ${esc(w?g.h:g.a)} won ${pc(w?R.hw:R.N-R.hw)}% of these sims, run on the pregame numbers.</p>`}
  return `${act}<div class="gsBig"><div><div class="p" style="color:${ca}">${pa.toFixed(pa>99||pa<1?1:0)}%</div><div class="l">${esc(g.a)} win</div></div><div class="small muted" style="text-align:center">${R.N.toLocaleString("en-US")}<br>sims</div><div><div class="p" style="color:${ch}">${ph.toFixed(ph>99||ph<1?1:0)}%</div><div class="l">${esc(g.h)} win</div></div></div>
   <div class="gsBar"><i style="width:${pa}%;background:${ca}"></i><i style="flex:1;background:${ch}"></i></div>
   <div class="gsTiles">${tl.map(x=>`<div><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join("")}</div>
   <h4>Winning margin</h4>${hist(g,R,f,w0)}
   <div class="gsTwo"><div><h4>Most common finals</h4>${R.top.map(([k,n])=>{const [a,h]=k.split("-");return `<div class="gsS"><span>${esc(ta)} ${a}, ${esc(th)} ${h}</span><span>${(100*n/R.N).toFixed(1)}%</span></div>`}).join("")}</div>
   ${R.pl.length?`<div><h4>Player averages</h4>${R.pl.map(p=>`<div class="gsS"><span>${esc(p.n)} <span class="muted small">${esc(T(p.t).abbr)} ${p.pos}</span></span><span>${Math.round(p.y/R.N)} ${p.un} · ${p.cut}+ in ${pc(p.c)}%</span></div>`).join("")}</div>`:""}</div>`}
function gameHTML(g,X,n){const nq=n==null?4:n;const sum=q=>q.slice(0,nq).reduce((a,b)=>a+b,0);const row=(t,q)=>`<tr><td>${badge(t)} ${esc(T(t).abbr)}</td>${q.map((v,i)=>`<td>${i<nq?v:"·"}</td>`).join("")}<td>${sum(q)}</td></tr>`;const win=X.h>X.a?g.h:g.a;
  return `<div class="gsG"><table><thead><tr><th>${nq<4?"Playing…":"Simulated final"}</th><th>1</th><th>2</th><th>3</th><th>4</th><th>T</th></tr></thead><tbody>${row(g.a,X.Q[0])}${row(g.h,X.Q[1])}</tbody></table>
   <ul class="gsP">${X.ev.filter(e=>+e.c[1]<=nq).map(e=>`<li><span>${e.c}</span><span>${esc(T(e.t).abbr)} ${e.n.toLowerCase()}</span><b>${e.s}</b></li>`).join("")}</ul>
   ${nq===4?`<p class="small" style="margin:10px 0 0"><b>${esc(win)} wins this one by ${Math.abs(X.h-X.a)}.</b>${X.pl.length?" "+X.pl.map(p=>`${esc(p.n)} ${p.y} ${p.un}`).join(" · "):""}</p>`:""}</div>`}
function simUI(c,g){if(!g||g.model==null){c.innerHTML='<p class="muted">The simulator needs a model line, and this game doesn\'t have one.</p>';return}
  const id=gid(g);const S1=SIMS[id]||(SIMS[id]={});const ad=ADJ[id]||(ADJ[id]={m:0,t:0});
  const sig=()=>[g.model,g.mkt,g.tot&&g.tot.model,g.tot&&g.tot.cur,ad.m,ad.t,!!PP,!!(typeof D2!=="undefined"&&D2&&!D2.loading)].join();
  const mTxt=()=>ad.m===0?"What if: <b>RKR line as is</b>":`What if: <b>${esc(ad.m>0?g.h:g.a)} plays ${Math.abs(ad.m)} point${Math.abs(ad.m)===1?"":"s"} better</b>`;
  const tTxt=()=>ad.t===0?"Scoring: <b>RKR total as is</b>":`Scoring: <b>${Math.abs(ad.t)} point${Math.abs(ad.t)===1?"":"s"} ${ad.t>0?"higher":"lower"}</b>`;
  c.innerHTML=`<div class="gsim"><div class="btns"><button type="button" class="btn primary" data-n="10000">Run 10,000 sims</button><button type="button" class="btn" data-n="1">Play one game</button><button type="button" class="btn" data-sshare>Share result</button><button type="button" class="btn" data-rs ${ad.m||ad.t?"":"hidden"}>Reset what-ifs</button></div>
   <div class="gsW"><label><span class="mt">${mTxt()}</span><input type="range" min="-14" max="14" step="1" value="${ad.m}" data-k="m" aria-label="Move the line toward ${esc(g.a)} or ${esc(g.h)}"></label><label><span class="tt">${tTxt()}</span><input type="range" min="-14" max="14" step="1" value="${ad.t}" data-k="t" aria-label="Move the total"></label></div>
   <div class="gone"></div><div class="gres" aria-live="polite"></div><p class="small muted" style="margin:12px 0 0">Starts from the RKR line (${esc(favTxt(g,g.model))}) and total${g.tot&&g.tot.model?` (${hfv(g.tot.model)})`:""}, including injuries. These percentages take the model at face value. Reed’s Picks also weigh the market, so a cover or over number here isn't a pick.</p></div>`;
  const root=c.firstElementChild,res=root.querySelector(".gres"),og=root.querySelector(".gone");let iv=0;
  const many=fresh=>{const k=sig();if(fresh||!S1.R||S1.k!==k){S1.nn=(S1.nn||0)+(fresh?1:0);S1.R=run(g,10000,ad,id+"|"+S1.nn);S1.k=k}res.innerHTML=resHTML(g,S1.R,res.clientWidth);if(window.FX&&(fresh||!S1.seen)){FX.hist(res.querySelector(".gsH"));res.querySelectorAll(".gsBig .p").forEach(p=>FX.count(p,1300))}S1.seen=1};
  const play=()=>{const X=S1.X=oneGame(g,ad);clearInterval(iv);if(RM()){og.innerHTML=gameHTML(g,X);return}let q=0;og.innerHTML=gameHTML(g,X,0);iv=setInterval(()=>{if(!og.isConnected)return clearInterval(iv);og.innerHTML=gameHTML(g,X,++q);if(q>=4)clearInterval(iv)},650)};
  if(S1.X)og.innerHTML=gameHTML(g,S1.X);many(false);
  root.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if("sshare" in b.dataset){if(window.APPX&&S1.R){S1.shareOne=S1.last==="one"&&!!S1.X;APPX.shareSim(g,S1,ad)}return}S1.last=b.dataset.n==="1"?"one":"many";if(b.dataset.n==="1")play();else if(b.dataset.n)many(true);else if("rs" in b.dataset){ad.m=ad.t=0;S1.X=null;simUI(c,g)}});
  root.addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;ad[k]=+e.target.value;root.querySelector(".mt").innerHTML=mTxt();root.querySelector(".tt").innerHTML=tTxt();root.querySelector("[data-rs]").hidden=!(ad.m||ad.t);clearTimeout(simUI.t);simUI.t=setTimeout(()=>many(false),90)});
  if(!g.final&&(!PP||!D2||D2.loading)){if(!PPL)loadProps();if(!D2||D2.loading)d2Load();let n=0;const w=setInterval(()=>{if(!root.isConnected||++n>25)return clearInterval(w);if(PP&&D2&&!D2.loading){clearInterval(w);many(false)}},350)}}
window.GBK={cols,parts,block:(g,m)=>card(g,m),props,propOpen,board,list,arc,arcList,simUI,run,one,means,rng,put};
try{if(S.games&&S.games.length||S.board){renderBoard();renderMuList()}}catch(e){}
})();
