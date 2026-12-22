/* ===== Sleek graphics look (Dec 22, 2026): slim condensed type, hairline rows, soft team-color glow, angled team panels.
   Applies only to canvases that build() hooks (c.__sl), so sim videos, clips and share images keep their own style. ===== */
const SLK=c=>GS.look!=="classic"&&!!(c&&c.__sl);
const slA=(hex,a)=>{const m=/^#?([0-9a-f]{6})/i.exec(hex||"");if(!m)return `rgba(88,166,255,${a})`;const n=parseInt(m[1],16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
/* a team color bright enough to glow on near-black */
function slGlow(c1){let k=c1,i=0;while(lum(k)<.09&&i++<7)k=shade(k,.18);return k}
function slHook(c){if(c.__sl||GS.look==="classic")return;c.__sl=1;const bp=c.beginPath.bind(c),fl=c.fill.bind(c);c.beginPath=()=>{c.__rr=null;bp()};
  /* white-slab layouts turn into dark glass: dark ink on them becomes light */
  c.__dk=gsel==="ddu"||gsel==="bottom25";if(c.__dk){const ft=c.fillText.bind(c),ink={"#111111":"#ffffff","#555b66":"#a9b6c3","#d61f33":"#ff6b7d","#14161c":"#ffffff","#000000":"#ffffff"};c.fillText=(...a)=>{const s=c.fillStyle,n=typeof s==="string"&&(ink[s]||(/^#[0-9a-f]{6}$/.test(s)&&lum(s)<.03?"#ffffff":0));if(!n)return ft(...a);c.fillStyle=n;ft(...a);c.fillStyle=s};/* no white halo on dark glass */const st=c.strokeText.bind(c);c.strokeText=(...a)=>{if(/^#(ffffff|fbfbfd)$|^rgba\(255, 255, 255/.test(c.strokeStyle))return;st(...a)}}
  c.fill=(...a)=>{const R=c.__rr;if(c.__dk&&!a.length&&R&&R[2]>90&&R[3]>40&&/^#(fbfbfd|ffffff)$/.test(c.fillStyle)){const [x,y,w,h]=R,s=c.fillStyle;c.save();c.shadowColor="transparent";const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,"#1b2838");g.addColorStop(1,"#0c131d");c.fillStyle=g;fl();c.fillStyle="rgba(255,255,255,.16)";bp();c.rect(x+R[4],y+h-2,w-2*R[4],2);fl();c.restore();c.fillStyle=s;return}if(a.length||!R||typeof c.fillStyle!=="string")return fl(...a);const [x,y,w,h,r]=R;const m=/^rgba\((\d+), ?(\d+), ?(\d+), ?([\d.]+)\)$/.exec(c.fillStyle);
    if(!m||w<150||h<26||w<h*1.15&&w<300||r>=h*.45)return fl();const dark=+m[1]+ +m[2]+ +m[3]<110,lite=+m[1]+ +m[2]+ +m[3]>700,al=+m[4];if(!(dark&&al>=.15&&al<=.9||lite&&al<=.2))return fl();
    const sv=c.fillStyle;c.save();c.shadowColor="transparent";c.shadowBlur=0;const g=c.createLinearGradient(x,0,x+w,0);const big=h>260,k=lite?Math.min(1.5,al/.08):1;
    g.addColorStop(0,`rgba(255,255,255,${(big?.055:.09)*k})`);g.addColorStop(.55,`rgba(255,255,255,${(big?.04:.04)*k})`);g.addColorStop(1,`rgba(255,255,255,${(big?.055:.012)*k})`);
    /* keep text readable over bright backgrounds */if(dark){c.fillStyle="rgba(4,7,12,.34)";fl()}c.fillStyle=g;fl();
    const ln=c.createLinearGradient(x,0,x+w,0);ln.addColorStop(0,slA(GS.accent,.75));ln.addColorStop(.22,"rgba(255,255,255,.2)");ln.addColorStop(1,"rgba(255,255,255,.04)");c.fillStyle=ln;const lh=h>70?2:1;bp();c.rect(x+r*.6,y+h-lh,w-r*1.2,lh);fl();c.restore();c.fillStyle=sv}}
/* fonts: same cap height as the heavy faces they replace, much lighter on the page */
const SLF={anton:[700,1.2],"archivo black":[600,1],bungee:[700,1]};
function slFont(f){const m=/^(.*?)(\d+(?:\.\d+)?)px\s+(.+)$/.exec(f);if(!m)return f;const fam=m[3].replace(/['"]/g,"").split(",")[0].trim().toLowerCase();const F=SLF[fam];if(!F)return f;return `${F[0]} ${(+m[2]*F[1]).toFixed(1)}px 'Barlow Condensed',${m[3]}`}
function slBg(c,W,H,cols,team){const base=c.createLinearGradient(0,0,W*.4,H);const d0=team?shade(cols[0],-.72):"#0b1220";base.addColorStop(0,d0);base.addColorStop(.55,"#070b12");base.addColorStop(1,"#04060a");c.fillStyle=base;c.fillRect(0,0,W,H);
  const S=Math.max(W,H),A=team?slGlow(cols[0]):GS.theme==="auto"?GS.accent:slGlow(cols[0]),B=team?slGlow(cols[1]&&lum(cols[1])>.03?cols[1]:cols[0]):slGlow(cols[0]);
  const orb=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,slA(col,a));g.addColorStop(.45,slA(col,a*.32));g.addColorStop(1,slA(col,0));c.fillStyle=g;c.fillRect(0,0,W,H)};
  orb(W*.95,-H*.02,S*.62,A,team?.62:.4);orb(-W*.08,H*.98,S*.5,B,team?.3:.22);
  /* two tapered light blades, top right */
  c.save();for(const [x,w,a] of [[.70,.055,.10],[.80,.012,.30],[.86,.10,.055]]){const g=c.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.beginPath();c.moveTo(W*(x+w)+H*.1,0);c.lineTo(W*x+H*.1,0);c.lineTo(W*x-H*.12,H*.62);c.lineTo(W*(x+w*.4)-H*.12,H*.62);c.closePath();c.fill()}c.restore();
  const v=c.createLinearGradient(0,H*.6,0,H);v.addColorStop(0,"rgba(2,4,8,0)");v.addColorStop(1,"rgba(2,4,8,.6)");c.fillStyle=v;c.fillRect(0,H*.6,W,H*.4)}
function bg(c,W,H,fallback){if(!SLK(c)||(GS.pattern||"sleek")!=="sleek")return bg0(c,W,H,fallback);const t=themeCols();slBg(c,W,H,t||fallback||[THEMES.lftg[1],THEMES.lftg[2]],!t&&!!fallback)}
/* small square behind a logo: a glow, not a box */
function teamFill(c,n,x,y,w,h){if(!SLK(c)||!(w>0&&h>0))return teamFill0(c,n,x,y,w,h);const c1=T(n).c1;
  if(Math.abs(w-h)<w*.2&&w<=240){const g=c.createRadialGradient(x+w/2,y+h/2,0,x+w/2,y+h/2,w*.52);const k=slGlow(c1);g.addColorStop(0,slA(k,.6));g.addColorStop(.55,slA(k,.24));g.addColorStop(1,slA(k,0));return g}return tileFill(c,n,x,y,w,h)}
function tileFill(c,n,x,y,w,h){if(!SLK(c))return teamFill0(c,n,x,y,w,h);const c1=T(n).c1;const g=c.createLinearGradient(x,y,x+w*.75,y+h);g.addColorStop(0,shade(c1,.1));g.addColorStop(.5,shade(c1,-.12));g.addColorStop(.503,shade(c1,-.26));g.addColorStop(1,shade(c1,-.5));return g}
function kicker(c,txt,x,y,align,size){if(!SLK(c))return kicker0(c,txt,x,y,align,size);if(GS.kickShow===false&&y<=170)return;if(GS.hAlign==="center"&&(align||"left")==="left"&&x<=80&&y<=170){x=c.canvas.width/2;align="center"}align=align||"left";const s0=(size||34)*.86;if(y<=170)y-=8;
  const bw=align==="left"?s0*1.05:0;let s=s0;for(const sp of [5,3,2]){c.letterSpacing=sp+"px";s=fitLine(c,txt,"600 $px 'Barlow Condensed',Oswald",s0,x+bw,y,align);if(s>=s0*.85)break}
  c.font="600 "+s+"px 'Barlow Condensed',Oswald";c.fillStyle=GS.gold;c.textAlign=align;c.fillText(txt,x+bw,y);c.letterSpacing="0px";c.textAlign="left";
  if(bw)for(let i=0;i<2;i++){const a=x+i*s*.36,h=s*.66;c.fillStyle=i?slA(GS.accent,.55):GS.accent;c.beginPath();c.moveTo(a+h*.35,y-h);c.lineTo(a+h*.35+s*.18,y-h);c.lineTo(a+s*.18,y);c.lineTo(a,y);c.closePath();c.fill()}}
/* headline: one slim slanted line, last word in the accent color */
function titleSleek(c,txt,x,y,size,maxW,align){const F=s=>`800 ${s}px 'Barlow Condensed',Anton`;const K=-.14;const cap=s=>s*.7;const fitS=(t,sz)=>{let s=Math.round(sz);c.font=F(s);while(c.measureText(t).width+cap(s)*.16>maxW&&s>16){s-=Math.max(1,Math.round(s*.03));c.font=F(s)}return s};
  const words=txt.split(" ");let L=[words],s=fitS(txt,size*1.02);
  if(s<size*.6&&words.length>1&&!HCNT){let best=null;for(let i=1;i<words.length;i++){const a=words.slice(0,i),b=words.slice(i);const s2=Math.min(fitS(a.join(" "),size*.62),fitS(b.join(" "),size*.62));if(!best||s2>best[0])best=[s2,a,b]}if(best[0]>s*1.1){s=best[0];L=[best[1],best[2]]}}
  c.font=F(s);const hi=slGlow(GS.accent),n=words.length;let seen=0;
  L.forEach((ws,li)=>{const yy=y-(L.length-1-li)*s*.8;const tw=c.measureText(ws.join(" ")).width;let xx=align==="center"?x-tw/2:align==="right"?x-tw:x;c.save();c.transform(1,0,K,1,-K*yy,0);c.textAlign="left";const sp=c.measureText(" ").width;
    for(const w of ws){seen++;const last=n>1&&seen===n;const g=c.createLinearGradient(0,yy-cap(s),0,yy);if(last){g.addColorStop(0,shade(hi,.45));g.addColorStop(1,hi)}else{g.addColorStop(0,"#ffffff");g.addColorStop(1,"#dbe4ee")}c.fillStyle=g;c.shadowColor=last?slA(hi,.45):"rgba(0,0,0,.35)";c.shadowBlur=s*.16;c.fillText(w,xx,yy);xx+=c.measureText(w).width+sp}c.restore()});c.textAlign="left";return s}
function chrome(c,W,H){if(!SLK(c))return chrome0(c,W,H);c.textBaseline="alphabetic";c.textAlign="left";const F=(mdlNote()||GS.footer||"").toUpperCase(),k=(+GS.footScale||100)/100,y=H-104,b=H-54;c.fillStyle="rgba(255,255,255,.14)";c.fillRect(64,y,W-128,1.5);c.fillStyle=GS.accent;c.fillRect(64,y-1,96,3.5);let used=0;
  if(GS.handle){const z=fit(c,GS.handle,"700 $px 'Barlow Condensed',Oswald",42*k,(W-128)*(F?.52:1));c.font=`700 ${z}px 'Barlow Condensed',Oswald`;c.fillStyle="#fff";used=c.measureText(GS.handle).width;c.fillText(GS.handle,64,b)}
  if(F){c.letterSpacing="3px";const z=fit(c,F,"600 $px 'Barlow Condensed',Oswald",25*k,Math.max(120,W-128-used-40));c.font=`600 ${z}px 'Barlow Condensed',Oswald`;c.fillStyle="rgba(255,255,255,.62)";c.textAlign="right";c.fillText(F,W-62,b-2);c.letterSpacing="0px";c.textAlign="left"}}
/* big matchup panels: two slanted team-color fields, oversized logos, thin divider */
async function slDuo(c,g,x,y,w,h,best){const sk=h*.13,mid=x+w/2,gap=10;const P=(i)=>{c.beginPath();if(!i){c.moveTo(x+14,y);c.lineTo(mid+sk/2-gap/2,y);c.lineTo(mid-sk/2-gap/2,y+h);c.lineTo(x+14,y+h);c.arcTo(x,y+h,x,y+h-14,14);c.lineTo(x,y+14);c.arcTo(x,y,x+14,y,14)}else{c.moveTo(mid+sk/2+gap/2,y);c.lineTo(x+w-14,y);c.arcTo(x+w,y,x+w,y+14,14);c.lineTo(x+w,y+h-14);c.arcTo(x+w,y+h,x+w-14,y+h,14);c.lineTo(mid-sk/2+gap/2,y+h)}c.closePath()};
  for(const [i,n,s] of [[0,g.a,g.as||[]],[1,g.h,g.hs||[]]]){const t=T(n),k=slGlow(t.c1);const cx=i?mid+w*.255:mid-w*.255,cw=w*.44;c.save();P(i);const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,shade(t.c1,.04));gr.addColorStop(1,shade(t.c1,-.62));c.fillStyle=gr;c.fill();c.clip();
    const og=c.createRadialGradient(cx,y+h*.4,0,cx,y+h*.4,h*.75);og.addColorStop(0,slA(shade(k,.25),.5));og.addColorStop(1,slA(k,0));c.fillStyle=og;c.fillRect(x,y,w,h);
    c.save();c.globalAlpha=.09;c.fillStyle="#fff";const e=i?x+w*.86:x+w*.05;c.beginPath();c.moveTo(e+sk,y);c.lineTo(e+sk+w*.05,y);c.lineTo(e+w*.05,y+h);c.lineTo(e,y+h);c.fill();c.restore();c.restore();
    const mood=!best&&gopt.showMood!==false;const ls=Math.min(cw*.82,h*(mood?.5:.56));await logoOrMono(c,n,cx,y+h*(mood?.41:.37),ls);c.textAlign="center";
    const nz=fit(c,n.toUpperCase(),"800 $px 'Barlow Condensed',Anton",Math.min(84,h*.155),cw);c.font=`800 ${nz}px 'Barlow Condensed',Anton`;c.fillStyle="#fff";c.fillText(n.toUpperCase(),cx,y+h*.835);
    if(gopt.showRank!==false){const r=[s[2],s[0]?"#"+s[0]+" KNAPPER":""].filter(Boolean).join("   ");const rz=fit(c,r,"600 $px 'Barlow Condensed',Oswald",Math.min(38,h*.075),cw);c.font=`600 ${rz}px 'Barlow Condensed',Oswald`;c.fillStyle="rgba(255,255,255,.75)";c.fillText(r,cx,y+h*.925)}c.textAlign="left";
    if(mood)moodPill(c,n,cx,y+h*.045,Math.max(26,Math.min(40,h*.07)),"center",cw)}
  const v=g.n||g.site==="neutral"?"VS":"AT",vz=Math.min(54,h*.11);c.font=`800 ${vz}px 'Barlow Condensed',Anton`;c.save();c.transform(1,0,-.14,1,.14*(y+h*.42),0);c.textAlign="center";const vw=c.measureText(v).width+34;c.fillStyle="#070b12";c.fillRect(mid-vw/2,y+h*.42-vz*.95,vw,vz*1.25);c.fillStyle=GS.gold;c.fillRect(mid-vw/2,y+h*.42+vz*.3,vw,3);c.fillStyle="#fff";c.fillText(v,mid,y+h*.42);c.restore();c.textAlign="left"}
/* "LABEL: VALUE | DETAIL" lines as a ledger: label left, value right */
function slRows(c,rows,x,y,w,h,best){const lh=Math.min(h/rows.length,118),y0=y+(h-lh*rows.length)/2;const lab=t=>`600 ${t}px 'Barlow Condensed',Oswald`,val=t=>`700 ${t}px 'Barlow Condensed',Anton`;
  rows.forEach((r,i)=>{const yy=y0+i*lh,m=yy+lh/2;if(i){const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,"rgba(255,255,255,.2)");g.addColorStop(1,"rgba(255,255,255,.06)");c.fillStyle=g;c.fillRect(x,yy,w,1.5)}
    let t=r.t,L="",V="",D="";const q=t.indexOf(": ");if(q>0&&!r.gold){L=t.slice(0,q);V=t.slice(q+2)}else if(/^CONFIDENCE /.test(t)){L="CONFIDENCE";V=t.slice(11)}else if(!r.gold&&!r.dim&&/^[^·|]+ [−-]?[\d.]+|PK/.test(t)&&!/^HYPO/.test(t)){L="VEGAS";V=t}
    if(!L){const z=fit(c,t,"600 $px 'Barlow Condensed',Oswald",Math.min(38,lh*.5),w);c.font=lab(z);c.fillStyle=r.gold?GS.gold:"rgba(255,255,255,.75)";c.textAlign="center";c.fillText(t,x+w/2,m+z*.33);c.textAlign="left";return}
    const sp=/\s*[|·]\s*/.exec(V);if(sp){D=V.slice(sp.index+sp[0].length);V=V.slice(0,sp.index)}const hot=r.hi||r.conf===3;
    const lz=Math.min(32,lh*.34);c.letterSpacing="2px";c.font=lab(lz);c.fillStyle="rgba(255,255,255,.62)";c.fillText(L,x,m+lz*.34);const lw=c.measureText(L).width;c.letterSpacing="0px";
    const vz0=Math.min(r.s>70?80:66,lh*.72);let vz=vz0,dz=vz*.62,vw,dw;for(;;){c.font=val(vz);vw=c.measureText(V).width;c.font=lab(dz);dw=D?c.measureText(D).width+vz*.36:0;if(vw+dw<=w-lw-34||vz<18)break;vz*=.95;dz=vz*.62}
    c.textAlign="right";if(D){c.font=lab(dz);c.fillStyle=hot?"#7ff0bf":GS.gold;c.fillText(D,x+w,m+vz*.34)}c.font=val(vz);c.fillStyle=hot?"#7ff0bf":"#fff";c.fillText(V,x+w-dw,m+vz*.34);c.textAlign="left"})}
