
/* ===== Live bet graphic (Dec 24, 2026): "jumping in" on a live number. Score, clock and the best live number fill in from the live feed; Reed can change any of it.
   His own bet, typed or tapped in; nothing here is a model call. ===== */
(function(){if(typeof GT==="undefined"||typeof renderGfxOpts!=="function"||GT.some(t=>t.k==="livebet"))return;
const KEY="rk_livebet",BKN={fanduel:"FanDuel",draftkings:"DraftKings",williamhill_us:"Caesars",caesars:"Caesars",bovada:"Bovada",hardrockbet:"Hard Rock",betmgm:"BetMGM",courtside:"Courtside",fanatics:"Fanatics",espnbet:"theScore Bet",betrivers:"BetRivers",ballybet:"Bally Bet",betparx:"betPARX",fliff:"Fliff",rebet:"ReBet"};
let J={gid:"",t:"sp",side:"",line:"",odds:"",u:"",bk:"",why:"",as:"",hs:"",clk:"",dd:"",pos:"",ts:0,pre:true,rkr:false};
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&Date.now()-s.ts<8*36e5)Object.assign(J,s)}catch(e){}
let PKT=null;const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(J))}catch(e){}/* the caption must always carry the same number as the image */clearTimeout(PKT);PKT=setTimeout(()=>{if(gsel==="livebet"&&$("postKit")&&!$("postKit").contains(document.activeElement))try{renderPostKit()}catch(e){}},500)};
const num=v=>{const n=parseFloat(String(v).replace(/[−–]/g,"-").replace(/[^\d.+-]/g,""));return isNaN(n)?null:n};
const game=()=>allGames().find(g=>String(g.id)===J.gid);
/* live state: ESPN's score first, then our own feed */
function now(id){const E=ESPNL&&ESPNL.g&&ESPNL.g[id],F=LVFEED&&LVFEED.g&&LVFEED.g[id];if(E&&espnFresh())return{as:E.as,hs:E.hs,q:E.q,clk:E.clk,half:E.half,done:E.done,pos:E.sit&&E.sit.pos||"",dd:E.sit&&!E.half&&E.sit.dd||""};if(F&&F.as!=null){const s=F.sit||{},g=allGames().find(x=>String(x.id)===id)||{};return{as:F.as,hs:F.hs,q:F.q,clk:F.clk,half:F.half,done:F.done,pos:s.pos==="h"?g.h:s.pos==="a"?g.a:"",dd:F.half?"":s.dd||""}}return null}
const clkT=n=>n.done?"Final":n.half?"Halftime":n.q>=5?"OT":`Q${n.q} ${n.clk}`;
/* games being played, newest kickoff first, then what is still to come today */
function list(){const G=allGames(),t=Date.now();const st=g=>{const n=now(String(g.id));return n?(n.done?2:0):g.done?3:Date.parse(g.k)<t?1:2.5};return G.map(g=>[g,st(g)]).filter(([g,s])=>s<2||Math.abs(Date.parse(g.k)-t)<20*36e5).sort((a,b)=>a[1]-b[1]||Date.parse(b[0].k)-Date.parse(a[0].k)).map(x=>x[0])}
/* best posted number for the side, in the last 12 minutes */
function bestNum(id,t,side){const v=LIVEL&&LIVEL.ip&&LIVEL.ip[id];if(!v||!Array.isArray(v[4])||Date.now()-v[3]*6e4>12*6e4)return null;let b=null;for(const [bk,h,tt] of v[4]){const raw=t==="sp"?h:tt;if(raw==null)continue;const val=t==="sp"?(side==="h"?+raw:-raw):+raw,good=t==="tt"&&side==="o"?-val:val;if(!b||good>b.g)b={g:good,val,bk}}return b&&{v:b.val,bk:BKN[b.bk]||b.bk}}
function fillLine(){J.man=false;if(J.t!=="sp"&&J.t!=="tt")return;const b=bestNum(J.gid,J.t,J.side);if(b){J.line=J.t==="sp"&&b.v>0?"+"+b.v:String(b.v);J.bk=b.bk}else{J.line="";J.bk=""}}
function fillScore(){const n=now(J.gid);J.ts=Date.now();if(n){J.as=n.as;J.hs=n.hs;J.clk=clkT(n);J.pos=n.pos;J.dd=n.dd}else{J.as=J.hs=J.clk=J.pos=J.dd=""}return !!n}
function pick(id,t,side){J.gid=String(id);if(t)J.t=t;const T0=J.t==="tt";if(side)J.side=side;else if(T0?!/^[ou]$/.test(J.side):!/^[ah]$/.test(J.side))J.side=T0?"o":"h";J.odds="";J.u="";J.why="";J.line="";J.bk="";fillScore();fillLine();keep()}
const etT=ts=>new Date(ts).toLocaleTimeString("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit"})+" ET";
const sideTeam=g=>J.side==="a"?g.a:g.h;
const fL=n=>n>0?"+"+n:n<0?"−"+Math.abs(n):"PK";
function betTxt(g){const n=num(J.line);if(J.t==="xt")return String(J.line||"").trim();if(J.t==="ml")return sideTeam(g)+" ML";if(n==null)return "";return J.t==="tt"?(J.side==="u"?"Under ":"Over ")+Math.abs(n):sideTeam(g)+" "+fL(n)}
const oddT=()=>{const n=num(J.odds);return n==null?"":n>0?"+"+n:n<0?"−"+Math.abs(n):""};
const unitT=()=>{const n=num(J.u);return n?`${n} unit${n===1?"":"s"}`:""};
function rows(g){const R=[],n=num(J.line),a=num(J.as),h=num(J.hs),ok=a!=null&&h!=null;
  if(J.t==="sp"&&n!=null||J.t==="ml"){const L=J.t==="ml"?0:n,m=ok?(J.side==="h"?h-a:a-h):null;const w=L>=0?(Number.isInteger(L)?L-1:Math.floor(L)):null;
    const need=L<0?`WIN BY ${Math.floor(-L)+1} OR MORE`:L===0||w<=0?"WIN THE GAME":`STAY WITHIN ${w}`;R.push({t:"TO CASH: "+need+(m==null?"":" | "+(m>0?"UP "+m:m<0?"DOWN "+-m:"TIED"))+(m==null?"":" NOW"),s:60})}
  if(J.t==="tt"&&n!=null&&ok){const s=a+h,k=J.side==="o"?Math.floor(n)+1-s:Math.ceil(n)-1-s;R.push({t:"TO CASH: "+(J.side==="o"?(k<=0?"ALREADY OVER":`${k} MORE POINT${k===1?"":"S"}`):(k<0?"ALREADY OVER THE NUMBER":k===0?"NO MORE POINTS":`${k} OR FEWER FROM HERE`))+` | ${s} SCORED`,s:60})}
  if(J.pre){if((J.t==="sp"||J.t==="ml")&&g.mkt!=null&&g.mkt!==""){const p=J.side==="h"?+g.mkt:-g.mkt,d=J.t==="sp"&&n!=null?n-p:0;R.push({t:`PREGAME: ${T(sideTeam(g)).abbr} ${fL(p)}`+(d>=.5?` | ${d} PTS BETTER`:""),s:60,hi:0})}
    else if(J.t==="tt"&&g.tot&&(g.tot.cur||g.tot.line)){const p=+(g.tot.cur||g.tot.line),d=n==null?0:J.side==="u"?n-p:p-n;R.push({t:`PREGAME: TOTAL ${p}`+(d>=.5?` | ${d} PTS BETTER`:""),s:60})}}
  if(J.rkr&&(J.t==="sp"||J.t==="ml")&&g.model!=null){const p=J.side==="h"?+g.model:-g.model;R.push({t:`MY PREGAME NUMBER: ${T(sideTeam(g)).abbr} ${fL(Math.round(p*10)/10)}`,s:60})}
  return R}

/* ---------- drawing ---------- */
const B=(w,s)=>`${w} ${s}px 'Barlow Condensed',Anton`;
async function score(c,g,x,y,w,h){const mid=x+w/2,sk=h*.16,cw=Math.min(w*.25,h*1.02),P=i=>{c.beginPath();if(!i){c.moveTo(x+14,y);c.lineTo(mid-cw/2+sk/2,y);c.lineTo(mid-cw/2-sk/2,y+h);c.lineTo(x+14,y+h);c.arcTo(x,y+h,x,y+h-14,14);c.lineTo(x,y+14);c.arcTo(x,y,x+14,y,14)}else{c.moveTo(mid+cw/2+sk/2,y);c.lineTo(x+w-14,y);c.arcTo(x+w,y,x+w,y+14,14);c.lineTo(x+w,y+h-14);c.arcTo(x+w,y+h,x+w-14,y+h,14);c.lineTo(mid+cw/2-sk/2,y+h)}c.closePath()};
  const a=num(J.as),b=num(J.hs);
  for(const [i,n,v,o] of [[0,g.a,a,b],[1,g.h,b,a]]){const t=T(n),k=slGlow(t.c1),pw=(w-cw)/2;c.save();P(i);const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,shade(t.c1,.02));gr.addColorStop(1,shade(t.c1,-.62));c.fillStyle=gr;c.fill();c.clip();const lx=i?x+w-pw*.27:x+pw*.27,og=c.createRadialGradient(lx,y+h*.4,0,lx,y+h*.4,h*.8);og.addColorStop(0,slA(shade(k,.25),.45));og.addColorStop(1,slA(k,0));c.fillStyle=og;c.fillRect(x,y,w,h);c.restore();
    const ls=Math.min(pw*.42,h*.56);await logoOrMono(c,n,lx,y+h*.40,ls);c.textAlign="center";const nz=fit(c,t.abbr,"700 $px 'Barlow Condensed',Oswald",h*.18,pw*.5);c.font=B(700,nz);c.fillStyle="rgba(255,255,255,.92)";c.fillText(t.abbr,lx,y+h*.89);
    const sx=i?x+w-pw*.72:x+pw*.72,sz=fit(c,String(v),"800 $px 'Barlow Condensed',Anton",h*.72,pw*.46);c.font=B(800,sz);c.fillStyle=v>=o?"#fff":"rgba(255,255,255,.66)";c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=14;c.fillText(String(v),sx,y+h*.5+sz*.35);c.shadowBlur=0;c.shadowColor="transparent";
    if(J.pos===n&&!/final|half/i.test(J.clk)){const bx=sx,by=y+h*.9;c.save();c.translate(bx,by);c.rotate(-.35);c.beginPath();c.ellipse(0,0,h*.075,h*.046,0,0,7);c.fillStyle="#d98c4a";c.fill();c.lineWidth=Math.max(2,h*.01);c.strokeStyle="#fff";c.stroke();c.restore()}}
  /* clock column */const fin=/final/i.test(J.clk);c.textAlign="center";const pz=h*.135;c.font=B(700,pz);c.letterSpacing="3px";const lt=fin?"FINAL":"LIVE",lw=c.measureText(lt).width+(fin?pz*.9:pz*1.7);c.letterSpacing="0px";const py=y+h*.16;c.beginPath();c.roundRect(mid-lw/2,py,lw,pz*1.5,pz*.3);c.fillStyle=fin?"rgba(255,255,255,.16)":"#d3182f";c.fill();c.font=B(700,pz);c.fillStyle="#fff";c.letterSpacing="3px";c.fillText(lt,mid+(fin?1:pz*.42),py+pz*1.1);c.letterSpacing="0px";if(!fin){c.beginPath();c.arc(mid-lw/2+pz*.62,py+pz*.75,pz*.22,0,7);c.fill()}
  if(!fin){const m=/^(Q\d|OT)\s+(.+)$/i.exec(J.clk||""),A=m?m[1].toUpperCase():(J.clk||"").toUpperCase(),D=m?m[2]:"";const az=fit(c,A,"800 $px 'Barlow Condensed',Anton",D?h*.24:h*.2,cw-sk*.8-8);c.font=B(800,az);c.fillStyle="#fff";c.fillText(A,mid,y+h*(D?.62:.68));if(D){const dz=fit(c,D,"600 $px 'Barlow Condensed',Oswald",h*.21,cw-sk-8);c.font=B(600,dz);c.fillStyle=GS.gold;c.fillText(D,mid,y+h*.85)}}c.textAlign="left"}
async function betBlock(c,g,x,y,w,h,ctr){const tm=J.t==="sp"||J.t==="ml"?sideTeam(g):null,sub=[oddT(),unitT(),J.bk].filter(Boolean).join("   ·   ").toUpperCase();let tx=betTxt(g).toUpperCase();
  const lh=Math.min(34,h*.12);c.textAlign="center";c.letterSpacing="4px";c.font=B(600,lh);c.fillStyle=GS.gold;c.fillText("MY BET",x+w/2+2,y+lh);c.letterSpacing="0px";
  const top=y+lh*1.55,sh=sub?Math.min(58,h*.2):0,bh=h-lh*1.55-sh*1.25;const ls=tm?Math.min(bh*.92,w*.24):0,gap=tm?w*.03:0;
  const F="800 $px 'Barlow Condensed',Anton";let L=[tx];let z=fit(c,tx,F,Math.min(260,bh*1.12),w-ls-gap);
  /* long names: name on one line, number on the next */
  const cut=tx.lastIndexOf(" ");if(cut>0&&J.t!=="xt"){const A=tx.slice(0,cut),D=tx.slice(cut+1),z2=Math.min(fit(c,A,F,bh*.6,w-ls-gap),fit(c,D,F,bh*.6,w-ls-gap));if(z2>z*1.02){z=z2;L=[A,D]}}
  if(J.t==="xt"){const q=tx.split(" ");let bs=null;for(let i=1;i<q.length;i++){const A=q.slice(0,i).join(" "),D=q.slice(i).join(" "),z2=Math.min(fit(c,A,F,bh*.56,w),fit(c,D,F,bh*.56,w));if(!bs||z2>bs[0])bs=[z2,A,D]}if(bs&&bs[0]>z*1.05){z=bs[0];L=[bs[1],bs[2]]}}
  c.font=F.replace("$",z);const tw=Math.max(...L.map(t=>c.measureText(t).width)),x0=x+(w-(ls+gap+tw))/2,lh2=z*.86,cy=top+bh/2;if(tm)await logoOrMono(c,tm,x0+ls/2,cy,ls);
  c.font=F.replace("$",z);c.textAlign="center";c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=18;L.forEach((t,i)=>{const yy=cy-(L.length-1)*lh2/2+i*lh2+z*.345,cx=x0+ls+gap+tw/2;const k=t.lastIndexOf(" "),nm=J.t==="xt"?t:L.length>1?(i?"":t):J.t==="xt"||k<0?t:t.slice(0,k+1),nb=J.t==="xt"?"":L.length>1?(i?t:""):J.t==="xt"||k<0?"":t.slice(k+1);const a=c.measureText(nm).width,b=c.measureText(nb).width;c.textAlign="left";c.fillStyle="#fff";c.fillText(nm,cx-(a+b)/2,yy);c.fillStyle="#7ff0bf";c.fillText(nb,cx-(a+b)/2+a,yy)});c.shadowBlur=0;c.shadowColor="transparent";
  if(sub){const sz=fit(c,sub,"700 $px 'Barlow Condensed',Oswald",sh,w);c.font=B(700,sz);c.textAlign="center";c.fillStyle="#fff";c.fillText(sub,x+w/2,y+h-sh*.12)}c.textAlign="left"}
function why(c,x,y,w,h){const t=String(J.why).trim();if(!t)return;let z=Math.min(44,h*.62);const W0=t.split(/\s+/);let L;for(;;){c.font=B(600,z);L=[""];for(const q of W0){const s=(L[L.length-1]+" "+q).trim();if(c.measureText(s).width>w&&L[L.length-1])L.push(q);else L[L.length-1]=s}if(L.length*z*1.15<=h||z<18)break;z*=.93}c.textAlign="center";c.fillStyle="rgba(255,255,255,.92)";const y0=y+(h-L.length*z*1.15)/2+z*.85;L.forEach((s,i)=>c.fillText(s,x+w/2,y0+i*z*1.15));c.textAlign="left"}
window.gLiveBet=async function(c){const g=game();if(!g)throw new Error("Pick a game first.");if(!betTxt(g))throw new Error(J.t==="xt"?"Type your bet.":"Type the number you bet.");if(num(J.as)==null||num(J.hs)==null)throw new Error("Type the score, or tap Update score once the game is live.");
  const {W,H}=dims(),wide=W>H*1.2,story=H>W*1.6,sq=!wide&&H<W*1.1;setB(c,"bg");const tc=J.t==="sp"||J.t==="ml"?T(sideTeam(g)):null;if(!themeCols()&&SLK(c)&&(GS.pattern||"sleek")==="sleek")slBg(c,W,H,tc?[tc.c1,tc.c2||tc.c1]:[T(g.h).c1,T(g.a).c1],true);else bg(c,W,H,tc?teamBg(tc.c1):undefined);setB(c,"body");
  const br=wide?66:sq?70:86,bx=W-64-br,by=wide?92:sq?96:122;if(GS.badge)obC(bx,by,br);
  kicker(c,kick2(`LIVE BET · ${J.ts?etT(J.ts):""}${g.bowl?" · "+g.bowl:" · "+wkN(wk())}`),64,wide?70:sq?72:92);titleText(c,head("JUMPING IN"),64,wide?156:sq?166:206,wide?98:sq?110:134);await brandBadge(c,bx,by,br);
  const R=rows(g),wy=String(J.why||"").trim(),X=64,Wd=W-128,top=wide?196:sq?200:story?300:256,bot=H-(wide?124:sq?126:140),A=bot-top;
  if(wide){const lw=Wd*.5,gp=44,sh=Math.min(A*.46,230);await score(c,g,X,top,lw,sh);if(J.dd)ddLine(c,X,top+sh+6,lw,34);const ry=top+sh+(J.dd?48:18);if(R.length)slRows(c,R,X,ry,lw,Math.min(bot-ry,R.length*92));await betBlock(c,g,X+lw+gp,top,Wd-lw-gp,A*(wy?.76:.94));if(wy)why(c,X+lw+gp,top+A*.8,Wd-lw-gp,A*.2);chrome(c,W,H);return{W,H}}
  const dh=J.dd?(sq?34:46):0,sh=Math.min(A*(sq?.27:.255),story?330:260),rh=R.length*(sq?70:story?112:88),wh=wy?(sq?64:story?170:104):0,gp=sq?16:story?44:26;const bh=A-sh-dh-rh-wh-gp*(2+(wh?1:0));let y=top;
  await score(c,g,X,y,Wd,sh);y+=sh;if(dh){ddLine(c,X,y+4,Wd,dh-4);y+=dh}y+=gp;await betBlock(c,g,X,y,Wd,Math.min(bh,story?620:430));y+=bh+gp;if(R.length)slRows(c,R,X,y,Wd,rh);y+=rh;if(wh)why(c,X,y+gp*.5,Wd,wh);chrome(c,W,H);return{W,H}};
function ddLine(c,x,y,w,h){const t=(J.pos?T(J.pos).abbr+" BALL  ·  ":"")+J.dd.toUpperCase();const z=fit(c,t,"600 $px 'Barlow Condensed',Oswald",Math.min(34,h*.8),w);c.font=B(600,z);c.textAlign="center";c.fillStyle="rgba(255,255,255,.72)";c.fillText(t,x+w/2,y+h*.78);c.textAlign="left"}

/* ---------- choices ---------- */
const inp=(id,v,ph,l,mode)=>`<div><label for="jb-${id}">${l}</label><input type="text" id="jb-${id}" value="${esc(v)}" placeholder="${esc(ph)}" autocomplete="off"${mode?` inputmode="${mode}"`:""}></div>`;
function ui(){const L=list();if(!J.gid||!L.some(g=>String(g.id)===J.gid)){const f=L[0];if(f)pick(f.id)}const g=game();if(!g)return `<p class="small muted">No games are on today.</p>`;const n=now(J.gid),nm=x=>{const s=now(String(x.id));return `${x.a} at ${x.h}`+(s?` (${s.done?"final":"live, "+s.as+"-"+s.hs})`:"")};
  const S=J.t==="tt"?[["o","Over"],["u","Under"]]:[["a",g.a],["h",g.h]];
  return `<div id="jbBox"><label for="jb-gid">Game</label>${sel("jb-gid",L.map(x=>[String(x.id),nm(x)]),J.gid)}
   <div class="jbG"><div><label for="jb-t">Bet</label>${sel("jb-t",[["sp","Spread"],["ml","Moneyline"],["tt","Total"],["xt","Something else"]],J.t)}</div>${J.t==="xt"?"":`<div><label for="jb-side">Side</label>${sel("jb-side",S,J.side)}</div>`}
   ${J.t==="ml"?"":J.t==="xt"?inp("line",J.line,"e.g. Tulane 2H −3.5","Your bet"):inp("line",J.line,J.t==="sp"?"+3.5":"52.5","Your number")}${inp("odds",J.odds,"−110","Odds (optional)")}${inp("u",J.u,"1","Units (optional)","decimal")}${inp("bk",J.bk,"e.g. FanDuel","Book (optional)")}</div>
   <p class="small muted" id="jbNote">${noteT()}</p>
   <div class="jbG">${inp("as",J.as,"0",esc(g.a)+" score","numeric")}${inp("hs",J.hs,"0",esc(g.h)+" score","numeric")}${inp("clk",J.clk,"Q3 2:40","Clock")}</div>
   <div class="controls"><button type="button" class="btn" id="jbUp">Update score</button><span class="small muted" id="jbAt">${J.ts?`Score as of ${esc(etT(J.ts))}${n?"":". No live feed for this game right now, so type it in."}`:""}</span></div>
   ${inp("why",J.why,"e.g. Tulane gets the ball to start the half","Why you like it (optional)")}
   <div class="ckrow">${chk("jb-pre",J.pre,"Show the pregame line")}${chk("jb-rkr",J.rkr,"Show my pregame model number")}</div></div>`}
const noteT=()=>{const b=(J.t==="sp"||J.t==="tt")&&bestNum(J.gid,J.t,J.side);return b?`Best live number I can see: ${J.t==="sp"?esc(fL(b.v)):b.v} at ${esc(b.bk)}. Change it to what you actually got.`:J.t==="xt"?"Type the bet the way you want it to read.":J.t==="ml"?"Add the odds you got.":"No live number for this one right now. Type the one you got."};
const og=renderGfxOpts;window.renderGfxOpts=renderGfxOpts=function(soft){if(gsel!=="livebet")return og.apply(this,arguments);if(soft&&document.activeElement&&$("gfxOpts").contains(document.activeElement))return;const r=og.apply(this,arguments);const o=$("gfxOpts"),b=$("jbBox");if(b)b.remove();o.insertAdjacentHTML("afterbegin",ui());return r};
$("gfxOpts").addEventListener("input",e=>{const k=(/^jb-(\w+)$/.exec(e.target.id)||[])[1];if(!k||e.target.tagName==="SELECT")return;J[k]=e.target.type==="checkbox"?e.target.checked:e.target.value;if(k==="as"||k==="hs"||k==="clk"){J.dd="";J.pos=""}if(k==="line")J.man=true;if(k!=="ts"&&!J.ts)J.ts=Date.now();keep()});
$("gfxOpts").addEventListener("change",e=>{const k=(/^jb-(\w+)$/.exec(e.target.id)||[])[1];if(!k||e.target.tagName!=="SELECT")return;const v=e.target.value;if(k==="gid")pick(v);else{J[k]=v;if(k==="t"){J.side=v==="tt"?"o":/^[ah]$/.test(J.side)?J.side:"h";J.line="";J.bk="";J.odds=""}if(k==="t"||k==="side")fillLine();keep()}renderGfxOpts();const f=$("jb-"+k);if(f)f.focus({preventScroll:true})});
$("gfxOpts").addEventListener("click",async e=>{if(e.target.id!=="jbUp")return;const b=e.target;b.disabled=true;b.textContent="Updating…";try{await espnPoll()}catch(x){}fillScore();if(!J.man)fillLine();keep();renderGfxOpts();queueBuild(0)});
/* the rest of the studio: name, sizes, captions */
GT.unshift({k:"livebet",n:"Live bet",d:"Jumping in: score, clock, your number"});SDEF.livebet=["portrait","square","story","wide"];TDEF.livebet=TDEF.bestbet||"lftg";TEAMBG.add("livebet");
const dt=defTitle;window.defTitle=defTitle=function(){return gsel==="livebet"?"JUMPING IN":dt.apply(this,arguments)};
const cb=capBuild;window.capBuild=capBuild=function(){if(gsel!=="livebet")return cb.apply(this,arguments);const g=game(),b=betTxt(g),pr=[oddT(),unitT(),J.bk].filter(Boolean).join(", "),sc=`${T(g.a).abbr} ${J.as}, ${T(g.h).abbr} ${J.hs}${J.clk?" ("+J.clk+")":""}`,wy=String(J.why||"").trim();
  const h=capPick(["Jumping in live.","Live bet. I'm in.","I like this number live:"],"livebet|"+J.ts),q=capPick(["Tail or fade?","Who's with me?","You in?"],"livebet|q"+J.ts),tg=[...new Set([tagT(g.a),tagT(g.h)])];
  const x=[h,"",b+(pr?` (${pr})`:""),sc,wy,"",q,["#CFB",...tg].join(" ")].filter((z,i,A)=>z||(i&&A[i-1])).join("\n");
  return{x:x.slice(0,280),ig:[h,"",`My bet: ${b}${pr?` (${pr})`:""}`,`Score when I bet it: ${sc}`,wy,"","Live lines move fast, so check your number. For entertainment. 21+, bet responsibly.","",q,"",["#CFB","#CollegeFootball","#LiveBetting",...tg].join(" ")].filter((z,i,A)=>z||(i&&A[i-1])).join("\n")}};
/* from the Live board: "Make graphic" under a spread or total */
window.LBET={open(id,t){pick(id,t==="total"?"tt":"sp");gsel="livebet";["title","kicker","sub"].forEach(k=>gopt[k]="");location.hash="#graphics";setTimeout(()=>{try{renderGfxTypes();renderGfxOpts();renderStyle();build()}catch(e){}},80)},get J(){return J},pick,snap(){const g=game(),t=g&&betTxt(g);if(!t||num(J.as)==null||num(J.hs)==null)return null;return{gid:J.gid,a:g.a,h:g.h,bowl:g.bowl||"",t:J.t,side:J.side,line:J.line,odds:J.odds,u:J.u,bk:J.bk,as:J.as,hs:J.hs,clk:J.clk,ts:J.ts,txt:t,oddT:oddT(),unitT:unitT()}}};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-lbgfx]");if(b){const [id,t]=b.dataset.lbgfx.split("|");LBET.open(id,t)}},true);
try{renderGfxTypes()}catch(e){}})();
