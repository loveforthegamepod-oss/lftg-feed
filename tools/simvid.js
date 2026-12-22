/* ===== Sim video (Dec 19, 2026): 1,000 model simulations of one game as a 9:16 captioned video, recorded in the browser (MP4 where supported, else WebM) ===== */
(function(){
const SV={game:"",cap:true,busy:false,url:null,ext:"mp4"};
const VW=1080,VH=1920,FPS=30;
const PAPER="#0b0f14",INK="#FFFFFF",SUB="rgba(255,255,255,.66)",LINE="rgba(255,255,255,.05)",EMPTY="rgba(255,255,255,.09)",DIM="rgba(255,255,255,.38)";
/* brand: the studio's own Style & branding (background theme + texture, headline style, badge, handle/footer, accent) */
const ACC=()=>(typeof GS!=="undefined"&&GS.accent)||"#58a6ff";
function hexA(h,a){h=String(h).replace("#","");if(h.length<6)return `rgba(88,166,255,${a})`;return `rgba(${parseInt(h.substr(0,2),16)},${parseInt(h.substr(2,2),16)},${parseInt(h.substr(4,2),16)},${a})`}
const FONT_H="Anton, 'Archivo Black', Impact, sans-serif",FONT_B="Oswald, 'Archivo Black', sans-serif";
function rng(seed){let a=0;for(const ch of String(seed))a=(a*31+ch.charCodeAt(0))>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const TM=n=>{try{return T(n)}catch(e){return{abbr:String(n).slice(0,4).toUpperCase(),c1:"#334155",c2:"#ffffff"}}};
/* a team color that reads on the paper ground */
/* team color that pops on graphite: brighten (keep the hue) before ever mixing toward white */
function brighten(h){h=String(h).replace("#","");if(h.length<6)return "#"+h;const n=[0,2,4].map(i=>parseInt(h.substr(i,2),16));const m=Math.max(...n,1),f=255/m;return "#"+n.map(v=>Math.min(255,Math.round(v*f)).toString(16).padStart(2,"0")).join("")}
function ink(t){const L=x=>{try{return lum(x)}catch(e){return .2}};let c=t.c1;if(L(c)<.2)c=brighten(c);for(const k of [.15,.3,.45])if(L(c)<.2)c=shade(c,k);return c}
function sameHue(a,b){try{if(lum(a)<.07&&lum(b)<.07)return true}catch(e){}const p=h=>{h=String(h).replace("#","");return[0,2,4].map(i=>parseInt(h.substr(i,2),16)||0)};const x=p(a),y=p(b);return Math.abs(x[0]-y[0])+Math.abs(x[1]-y[1])+Math.abs(x[2]-y[2])<120}
const num=v=>(v>0?"+":v<0?"\u2212":"")+(Math.abs(v)%1?Math.abs(v).toFixed(1):Math.abs(v));
const lastName=n=>{const p=String(n||"").replace(/ (Jr\.|Sr\.|II|III|IV)$/,"").split(" ");return p[p.length-1]||n};

/* ---------- players: starters from the two-deep, yards per game from last 3 games (else season / games) ---------- */
function yds(s,kind){s=String(s||"").replace(/(\d),(\d{3})(?!\d)/g,"$1$2");let m;if(kind==="QB")m=/\d+\/\d+,\s*(-?\d+)\s*yds/.exec(s);else if(kind==="RB")m=/car,\s*(-?\d+)\s*yds/.exec(s);else m=/rec,\s*(-?\d+)\s*yds/.exec(s);return m?+m[1]:null}
function rushQB(s){const m=/(-?\d+) rush yds/.exec(String(s||""));return m?+m[1]:0}
function starter(team,k,kind){let D;try{D=d2Team(team)}catch(e){D=null}if(!D)return null;const row=D.rows.find(r=>r.k===k);if(!row)return null;const p=row.s&&!row.s.out?row.s:row.b&&!row.b.out?row.b:row.s;if(!p)return null;
  const gp=(D.ST&&D.ST.t&&+D.ST.t.gp)||12;const l3=yds(p.line,kind),sz=yds(p.season,kind);const per=l3!=null&&l3>0?l3/3:sz!=null?sz/gp:null;if(per==null||per<=0)return null;
  return{n:p.n,num:p.num||"",team,kind,avg:per,szn:sz!=null?sz/gp:null,rush:kind==="QB"?rushQB(p.season)/gp:0,cut:kind==="QB"?300:100}}
function teamLine(team){let st=null;try{st=d2St(team)}catch(e){}const t=st&&st.t||{};return{gp:+t.gp||null,ppg:t.ppg!=null?+t.ppg:null,opp:t.opp!=null?+t.opp:null,ypg:t.ypg!=null?+t.ypg:null}}

/* ---------- the simulation ---------- */
/* rein in freak outliers without a visible ceiling */
const soft=(y,k)=>{const c=k==="QB"?400:k==="RB"?190:180;return y>c?Math.round(c+(y-c)*.4):y};
function simulate(g){const r=rng("sv|"+g.id);const mu=-(+g.model||0),tot=+(g.tot&&g.tot.model)||((+(g.tot&&g.tot.line))||52),N=1000;
  const pH=(tot+mu)/2,pA=(tot-mu)/2;const P=[];for(const [team,side] of [[g.a,"a"],[g.h,"h"]])for(const [k,kind] of [["QB","QB"],["RB","RB"],["WR1","WR"]]){const p=starter(team,k,kind);if(p){if(p.szn!=null)p.avg=.4*p.avg+.6*p.szn;/* season steadies the last-3 number, same as the site simulator */p.side=side;p.games=[];P.push(p)}}
  const sims=[];let hw=0;for(let i=0;i<N;i++){const M=mu+13.5*gauss(r),Tt=Math.max(17,tot+11*gauss(r));let h=Math.max(0,Math.round((Tt+M)/2)),a=Math.max(0,Math.round((Tt-M)/2));if(h===a){if(M>=0)h+=3;else a+=3}
    const s={h,a,best:null,bv:-1};for(const p of P){const pts=p.side==="h"?h:a,proj=p.side==="h"?pH:pA,f=Math.max(.35,Math.min(1.9,pts/Math.max(7,proj)));
      const sd=p.kind==="QB"?.22:p.kind==="RB"?.38:.5,w=p.kind==="QB"?.45:p.kind==="RB"?.4:.5;const y=soft(Math.max(p.kind==="QB"?40:0,Math.round(p.avg*(1-w+w*f)*Math.exp(sd*gauss(r)-sd*sd/2))),p.kind);
      const ry=p.kind==="QB"?Math.max(0,Math.round(p.rush*(.6+.4*f)*Math.exp(.6*gauss(r)-.18))):0;p.games.push([y,ry]);const won=(p.side==="h")===(h>a);const v=(y/Math.max(p.avg,20)+(p.kind==="QB"?.35*ry/Math.max(p.rush,15):0))*(won?1.15:1);if(v>s.bv){s.bv=v;s.best=p}}
    if(h>a)hw++;sims.push(s)}
  for(const p of P){const ys=p.games.map(x=>x[0]);p.mean=ys.reduce((x,y)=>x+y,0)/N;p.hits=ys.filter(y=>y>=p.cut).length;p.bestGame=Math.max(...ys);p.over=0;
    let w=0,n=0;sims.forEach((s,i)=>{if(ys[i]>=p.cut){n++;if((p.side==="h")===(s.h>s.a))w++}});p.winWhen=n?Math.round(100*w/n):null;p.takes=sims.filter(s=>s.best===p).length}
  const mk=+g.mkt;const favH=isFinite(mk)&&mk!==0?mk<0:mu>=0;const dog=favH?"a":"h";const dogW=sims.filter(s=>dog==="h"?s.h>s.a:s.a>s.h);
  const avg=k=>sims.reduce((x,s)=>x+s[k],0)/N;
  return{N,sims,hw,aw:N-hw,P,dog,dogW:dogW.length,dogOne:dogW.filter(s=>Math.abs(s.h-s.a)<=8).length,avgH:avg("h"),avgA:avg("a"),mu,tot}}

/* ---------- labels ---------- */
function seedOf(n){try{const f=PLM&&PLM.lists&&PLM.lists.cfp&&PLM.lists.cfp.field;if(f){const i=f.indexOf(n);if(i>=0)return i+1}}catch(e){}return null}
function rankOf(g,side){const x=side==="a"?g.as:g.hs;return x&&x[0]?+x[0]:null}
function recOf(g,side){const x=side==="a"?g.as:g.hs;return x&&x[2]||""}
function ctx(g){const A=TM(g.a),H=TM(g.h);let ca=ink(A),ch=ink(H);if(sameHue(ca,ch)){const alt=lum(A.c2)>.2?shade(A.c2,-.4):A.c2;ca=sameHue(alt,ch)||lum(alt)>.42?(sameHue("#B91C1C",ch)?"#1D4ED8":"#B91C1C"):alt}
  return{A,H,ca,ch,sa:seedOf(g.a),sh:seedOf(g.h),ra:rankOf(g,"a"),rh:rankOf(g,"h"),na:g.a,nh:g.h,brand:(typeof GS!=="undefined"&&GS.footer)||"",handle:(typeof GS!=="undefined"&&GS.handle)||"",bowl:g.bowl||""}}

/* ---------- drawing helpers ---------- */
function mkBg(W,H){const o=document.createElement("canvas");o.width=W;o.height=H;const c=o.getContext("2d");try{bg(c,W,H)}catch(e){const g=c.createLinearGradient(0,0,W*.35,H);g.addColorStop(0,"#222b38");g.addColorStop(1,"#0b0f14");c.fillStyle=g;c.fillRect(0,0,W,H)}return o}
function paper(c){if(SV.halfNow){c.clearRect(0,0,VW,VH);return}if(!SV.bgF)SV.bgF=mkBg(VW,VH);c.drawImage(SV.bgF,0,0)}
function badgeAt(c,L,x,y,r){if(typeof GS==="undefined"||!GS.badge)return;const R0=GS.badgeShape==="circle"?r:GS.badgeShape==="square"?r*.06:r*.28;c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=r*.25;c.shadowOffsetY=r*.06;rrect(c,x-r,y-r,2*r,2*r,R0,ACC());c.restore();
  const i=L&&L.__brand;c.save();rrect(c,x-r,y-r,2*r,2*r,R0);c.clip();if(i){const k=Math.max(2*r/i.width,2*r/i.height);c.drawImage(i,x-i.width*k/2,y-i.height*k/2,i.width*k,i.height*k)}else txt(c,"RK",x,y+r*.25,r*.8,"#FFFFFF");c.restore();
  if(GS.badgeRing!=="none"){c.save();rrect(c,x-r,y-r,2*r,2*r,R0);c.lineWidth=Math.max(4,r*.07);c.strokeStyle=GS.badgeRing==="gold"?GS.gold:"#ffffff";c.stroke();c.restore()}}
function txt(c,s,x,y,size,col,o={}){c.save();c.font=`${o.w||""} ${size}px ${o.f||FONT_H}`;c.fillStyle=col;c.textAlign=o.al||"center";c.textBaseline=o.bl||"alphabetic";if(o.max){let sz=size;while(c.measureText(s).width>o.max&&sz>12){sz-=2;c.font=`${o.w||""} ${sz}px ${o.f||FONT_H}`}}c.globalAlpha=o.a==null?1:o.a;c.fillText(s,x,y);c.restore()}
function rrect(c,x,y,w,h,r,fill,stroke){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke()}}
function card(c,x,y,w,h){c.save();c.shadowColor="rgba(0,0,0,.35)";c.shadowBlur=28;c.shadowOffsetY=10;rrect(c,x,y,w,h,22,"rgba(13,17,23,.72)");c.restore();c.save();rrect(c,x+1,y+1,w-2,h-2,21);c.strokeStyle=hexA(ACC(),.28);c.lineWidth=2;c.stroke();c.restore()}
function logo(c,L,n,cx,cy,s){const i=L[n];if(i){const k=Math.min(s/i.width,s/i.height);c.drawImage(i,cx-i.width*k/2,cy-i.height*k/2,i.width*k,i.height*k)}else{const t=TM(n);txt(c,t.abbr,cx,cy+s*.2,s*.5,ink(t))}}
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);
function head(c,title,sub,p,L){const k=ease(p*3);c.save();c.globalAlpha=k;try{kicker(c,SV.kick||"",64,112,"left",32)}catch(e){txt(c,SV.kick||"",64,112,32,"#fff",{al:"left",f:"'Archivo Black'"})}
  c.save();c.shadowColor="rgba(0,0,0,.55)";c.shadowBlur=18;c.shadowOffsetY=6;txt(c,String(title).toUpperCase(),64,222,112,"#FFFFFF",{al:"left",max:VW-64-240});c.restore();
  c.fillStyle=ACC();c.fillRect(64,242,140*k,8);if(sub)txt(c,sub.toUpperCase(),64,290,30,"rgba(255,255,255,.85)",{al:"left",f:FONT_B,w:"600",max:VW-128});c.restore();badgeAt(c,L,VW-128,128,76)}
function footer(c,X){if(SV.halfNow)return;try{c.save();chrome(c,VW,VH);c.restore()}catch(e){const b=(X.brand||"").toUpperCase(),h=X.handle||"";txt(c,[b,h].filter(Boolean).join("  \u00B7  "),VW/2,VH-70,30,SUB,{f:FONT_B,w:"600",max:960})}}
function caption(c,s,p){if(!SV.cap||!s||SV.halfNow)return;const words=s.split(" "),chunks=[];for(let i=0;i<words.length;i+=4)chunks.push(words.slice(i,i+4).join(" "));const i=Math.min(chunks.length-1,Math.floor(p*chunks.length*1.05));const t=chunks[i].toUpperCase();
  c.save();c.font=`60px ${FONT_H}`;let w=c.measureText(t).width;const sz=w>900?60*900/w:60;c.font=`${sz}px ${FONT_H}`;w=c.measureText(t).width;rrect(c,VW/2-w/2-30,1595,w+60,sz+44,10,"#FFFFFF");c.fillStyle="#0b0f14";c.textAlign="center";c.fillText(t,VW/2,1595+sz+14);c.restore()}

/* ---------- player photos: only the headshots Reed uploads (shared studio headshot library, this browser) ---------- */
function photoCover(c,im,x,y,w,h,r){c.save();rrect(c,x,y,w,h,r);c.clip();const k=Math.max(w/im.width,h/im.height);c.drawImage(im,x+(w-im.width*k)/2,y+(h-im.height*k)*.2,im.width*k,im.height*k);c.restore()}
function pcard(c,L,q,x,col){const im=L&&L["__p|"+q.n];if(!im){txt(c,q.num?"#"+q.num:"",x+230,700,300,col,{max:380});return}
  photoCover(c,im,x+24,354,412,392,18);if(q.num){c.save();rrect(c,x+40,370,104,64,12,col);c.restore();txt(c,"#"+q.num,x+92,420,48,"#FFFFFF")}}
function prow(c,L,q,cx,cy,col){const im=L&&L["__p|"+q.n];if(!im){txt(c,q.num?"#"+q.num:"",cx,cy+33,84,col);return}
  c.save();c.beginPath();c.arc(cx,cy,62,0,2*Math.PI);c.closePath();c.clip();const k=Math.max(124/im.width,124/im.height);c.drawImage(im,cx-im.width*k/2,cy-62-(im.height*k-124)*.1,im.width*k,im.height*k);c.restore();c.save();c.strokeStyle=col;c.lineWidth=5;c.beginPath();c.arc(cx,cy,62,0,2*Math.PI);c.stroke();c.restore()}

/* ---------- scenes ---------- */
function scenes(g,R,X){const A=X.A,H=X.H,an=A.abbr,hn=H.abbr;SV.kick=`${an} @ ${hn} \u00B7 1,000 SIMS`.toUpperCase();const P=R.P;const favH=R.dog==="a";const fav=favH?g.h:g.a,dogN=favH?g.a:g.h;
  const W=R.hw>=R.aw?g.h:g.a,Wn=Math.max(R.hw,R.aw);const vs=(k)=>{const a=P.find(p=>p.side==="a"&&p.kind===k),h=P.find(p=>p.side==="h"&&p.kind===k);return a&&h?[a,h]:null};
  const S=[];const add=(d,cap,draw)=>{const b=Math.max(d,Math.round((cap.length/14+1)*10)/10);S.push({d:b,base:b,base0:d,cap,draw})};/* room for the line to be read aloud (about 14 characters a second), so CapCut/TikTok text-to-speech fits a voice-off video */
  const tag=(n,seed,rk)=>seed?`No. ${seed} seed ${n}`:rk?`No. ${rk} ${n}`:n;
  add(7,`We ran ${g.a} ${g.n?"against":"at"} ${g.h} through the model 1,000 times. Here's what happened.`,(c,p,L)=>{paper(c);const k=ease(p*4);head(c,`${an} @ ${hn}`,`Matchup projection${X.bowl?" \u00B7 "+X.bowl:""}`,p,L);
    const n=Math.max(1,Math.min(1000,Math.round(1000*ease(Math.min(1,p/.75)))));txt(c,n.toLocaleString("en-US"),VW/2,545,230,"#FFFFFF",{a:k});txt(c,"SIMULATIONS",VW/2,660,76,INK,{a:k});
    const s=R.sims[n-1];card(c,90,690,900,140);txt(c,"SIM #"+n,150,775,40,SUB,{al:"left",f:FONT_B,w:"600"});logo(c,L,g.a,470,760,70);txt(c,String(s.a),590,790,84,s.a>s.h?X.ca:DIM);txt(c,"\u2013",660,785,60,SUB);txt(c,String(s.h),740,790,84,s.h>s.a?X.ch:DIM);logo(c,L,g.h,860,760,70);
    card(c,90,870,900,600);const cols=40,rows=25,cw=21,gx=(VW-cols*cw)/2+1,gy=905;for(let i=0;i<1000;i++){const x=gx+(i%cols)*cw,y=gy+Math.floor(i/cols)*cw;c.fillStyle=i<n?(R.sims[i].h>R.sims[i].a?X.ch:X.ca):EMPTY;c.fillRect(x,y,cw-4,cw-4)}
    txt(c,`${an} wins`,110,1515,30,X.ca,{al:"left",f:FONT_B,w:"700"});txt(c,`${hn} wins`,970,1515,30,X.ch,{al:"right",f:FONT_B,w:"700"});footer(c,X)});
  add(4,X.sa||X.sh?`It's ${tag(g.a,X.sa)} ${g.n?"against":"at"} ${tag(g.h,X.sh)}${X.bowl?", in the "+X.bowl:""}.`:`It's ${X.ra?"No. "+X.ra+" ":""}${g.a}, ${recOf(g,"a")}, ${g.n?"against":"at"} ${X.rh?"No. "+X.rh+" ":""}${g.h}, ${recOf(g,"h")}${X.bowl?", in the "+X.bowl:""}.`,(c,p,L)=>{paper(c);const k=ease(p*3);
    const top=X.sa?String(X.sa):X.ra?"#"+X.ra:"",bot=X.sh?String(X.sh):X.rh?"#"+X.rh:"";
    c.save();c.globalAlpha=k;txt(c,top,330,700,400,X.ca,{max:460});logo(c,L,g.a,770,520,330);c.restore();
    c.save();c.translate(VW/2,860);c.rotate(-.06);rrect(c,-620,-80,1240,160,0,"#FFFFFF");txt(c,X.sa||X.sh?`${X.sa||"\u2013"} SEED  VS  ${X.sh||"\u2013"} SEED`:`${recOf(g,"a")}  VS  ${recOf(g,"h")}`,0,32,96,"#0b0f14");c.restore();
    c.save();c.globalAlpha=ease(p*3-.4);logo(c,L,g.h,310,1200,330);txt(c,bot,760,1380,400,X.ch,{max:460});c.restore();
    txt(c,(X.bowl||"").toUpperCase(),VW/2,1520,40,SUB,{f:FONT_B,w:"600",max:900});footer(c,X)});
  add(7,`${W} wins ${Wn} of the 1,000 sims. Average score: ${R.avgH>=R.avgA?g.h+" "+Math.round(R.avgH)+", "+g.a+" "+Math.round(R.avgA):g.a+" "+Math.round(R.avgA)+", "+g.h+" "+Math.round(R.avgH)}.`,(c,p,L)=>{paper(c);head(c,"OUT OF 1,000","EACH BLOCK = 10 SIMS",p,L);
    card(c,140,330,800,800);const n=Math.round(100*ease(Math.min(1,p/.7)));const aB=Math.round(R.aw/10);for(let i=0;i<100;i++){const x=180+(i%10)*74,y=370+Math.floor(i/10)*74;rrect(c,x,y,62,62,10,i<n?(i<aB?X.ca:X.ch):EMPTY)}
    const ka=Math.round(R.aw*Math.min(1,n/Math.max(1,aB))),kh=Math.round(R.hw*Math.max(0,Math.min(1,(n-aB)/Math.max(1,100-aB))));
    logo(c,L,g.a,190,1240,90);txt(c,String(ka),260,1280,120,X.ca,{al:"left"});txt(c,String(kh),820,1280,120,X.ch,{al:"right"});logo(c,L,g.h,890,1240,90);
    const ln=g.mkt!=null&&g.mkt!==""?`MODEL ${num(+g.model)}  \u00B7  VEGAS ${num(+g.mkt)}  (${hn})`:`MODEL ${num(+g.model)} (${hn})`;
    txt(c,`AVG SCORE  ${an} ${R.avgA.toFixed(1)}  \u2013  ${hn} ${R.avgH.toFixed(1)}`,VW/2,1400,46,INK,{f:FONT_B,w:"700",a:ease(p*3-1)});txt(c,ln,VW/2,1460,36,SUB,{f:FONT_B,w:"600",a:ease(p*3-1.3),max:960});footer(c,X)});
  const TA=teamLine(g.a),TH=teamLine(g.h);const rowsT=[["RECORD",recOf(g,"a"),recOf(g,"h"),null],["POINTS SCORED",TA.ppg,TH.ppg,1],["POINTS ALLOWED",TA.opp,TH.opp,-1],["YARDS PER GAME",TA.ypg,TH.ypg,1],["MODEL RANK",X.ra?"#"+X.ra:null,X.rh?"#"+X.rh:null,null]].filter(r=>r[1]!=null&&r[2]!=null&&r[1]!==""&&r[2]!=="");
  if(rowsT.length>=2){const better=rowsT.find(r=>r[3]&&r[1]!==r[2]);const hb=better?((better[3]>0)===(+better[2]>+better[1])):false,bt=better?(hb?g.h:g.a):null;
    add(7,bt?`On paper, ${bt} has the edge in ${better[0].toLowerCase()}, ${hb?better[2]:better[1]} to ${hb?better[1]:better[2]}.`:`On paper, these two are close.`,(c,p,L)=>{paper(c);head(c,"TALE OF THE TAPE","THIS SEASON \u00B7 REAL STATS",p,L);
      rowsT.forEach((r,i)=>{const y=340+i*210,k=ease(p*3-i*.35);c.save();c.globalAlpha=k;card(c,70,y,940,170);txt(c,String(r[1]),110,y+112,84,X.ca,{al:"left"});txt(c,String(r[2]),970,y+112,84,X.ch,{al:"right"});txt(c,r[0],VW/2,y+70,38,INK,{f:FONT_B,w:"700"});
        let fa=.5;const a=parseFloat(r[1]),h=parseFloat(r[2]);if(r[3]&&a+h>0)fa=r[3]>0?a/(a+h):h/(a+h);const bw=360,bx=VW/2-bw/2,by=y+108;c.fillStyle=X.ca;c.fillRect(bx,by,bw*fa*k,14);c.fillStyle=X.ch;c.fillRect(bx+bw*fa,by,bw*(1-fa)*k,14);c.restore()});footer(c,X)})}
  for(const [k,title,unit] of [["QB","QB VS QB","PASS YDS"],["RB","RB VS RB","RUSH YDS"],["WR","WR VS WR","REC YDS"]]){const pr=vs(k);if(!pr)continue;const [pa,ph]=pr;const lead=pa.mean>=ph.mean?pa:ph;
    const capT=k==="QB"?`${lastName(lead.n)} averages ${Math.round(lead.mean)} passing yards, and goes for 300 or more in ${lead.hits} of the sims.`:lead.winWhen==null?`${lastName(lead.n)} averages ${Math.round(lead.mean)} yards in the sims.`:`When ${lastName(lead.n)} hits 100 yards, ${lead.side==="h"?g.h:g.a} wins ${lead.winWhen}% of the time.`;
    add(7,capT,(c,p,L)=>{paper(c);head(c,title,"IN 1,000 SIMS",p,L);[[pa,X.ca,70],[ph,X.ch,550]].forEach(([q,col,x],j)=>{const k2=ease(p*3-j*.3);c.save();c.globalAlpha=k2;card(c,x,330,460,1040);
      pcard(c,L,q,x,col);c.fillStyle=col;c.fillRect(x+40,760,380,10);txt(c,lastName(q.n).toUpperCase(),x+230,850,72,INK,{max:400});txt(c,`${TM(q.team).abbr} ${k}`,x+230,900,32,SUB,{f:FONT_B,w:"600"});
      const st=[[`AVG ${unit}`,Math.round(q.mean)],[k==="QB"?"300+ GAMES":"100+ GAMES",q.hits],["BEST GAME",q.bestGame]];st.forEach(([l,v],i)=>{const y=1000+i*110;c.fillStyle="rgba(255,255,255,.12)";c.fillRect(x+40,y+34,380,3);txt(c,l,x+40,y,30,SUB,{al:"left",f:FONT_B,w:"600"});txt(c,String(v),x+420,y,56,col,{al:"right"})});c.restore()});
      if(k!=="QB"){const t=`WHEN HE HITS 100: ${TM(pa.team).abbr} WINS ${pa.winWhen==null?"\u2013":pa.winWhen+"%"}  \u00B7  ${TM(ph.team).abbr} WINS ${ph.winWhen==null?"\u2013":ph.winWhen+"%"}`;txt(c,t,VW/2,1450,34,INK,{f:FONT_B,w:"700",a:ease(p*3-1),max:960})}footer(c,X)})}
  add(6,`Upset alert. ${dogN} wins it ${R.dogW} times, and ${R.dogOne} of those come by one score.`,(c,p,L)=>{paper(c);head(c,"UPSET ALERT",`${TM(dogN).abbr.toUpperCase()} WINS IT \u00B7 1,000 SIMS`,p,L);const dc=dogN===g.h?X.ch:X.ca;
    const k=ease(Math.min(1,p/.7)),cx=VW/2,cy=820,rr=330;c.lineCap="round";c.lineWidth=60;c.strokeStyle=EMPTY;c.beginPath();c.arc(cx,cy,rr,Math.PI,2*Math.PI);c.stroke();c.strokeStyle=dc;c.beginPath();c.arc(cx,cy,rr,Math.PI,Math.PI+Math.PI*Math.max(.01,R.dogW/1000*k));c.stroke();
    txt(c,String(Math.round(R.dogW*k)),cx,cy-20,230,dc);txt(c,"OUT OF 1,000",cx,cy+40,36,SUB,{f:FONT_B,w:"600"});
    [[R.dogW,"UPSETS",220],[R.dogOne,"BY ONE SCORE",560]].forEach(([v,l,x])=>{card(c,x,1000,300,200);txt(c,String(Math.round(v*k)),x+150,1110,96,INK);txt(c,l,x+150,1160,28,SUB,{f:FONT_B,w:"600"})});footer(c,X)});
  const top=P.filter(q=>q.takes>0).sort((x,y)=>y.takes-x.takes).slice(0,5);if(top.length>=2){const b=top[0];
    add(6,`The best player on the field? ${lastName(b.n)}, in ${b.takes} of the sims.`,(c,p,L)=>{paper(c);head(c,"WHO TAKES OVER?","BEST PLAYER ON THE FIELD \u00B7 TIMES IN 1,000 SIMS",p,L);
      top.forEach((q,i)=>{const y=340+i*200,k=ease(p*3-i*.3);c.save();c.globalAlpha=k;const col=q.side==="h"?X.ch:X.ca;card(c,70,y,940,170);txt(c,String(i+1),120,y+112,70,SUB);
        prow(c,L,q,230,y+85,col);txt(c,lastName(q.n).toUpperCase(),340,y+90,54,INK,{al:"left",max:440});txt(c,`${TM(q.team).abbr} ${q.kind}`,340,y+132,28,SUB,{al:"left",f:FONT_B,w:"600"});
        txt(c,String(Math.round(q.takes*k)),960,y+112,80,col,{al:"right"});c.fillStyle=EMPTY;c.fillRect(340,y+146,440,8);c.fillStyle=col;c.fillRect(340,y+146,440*q.takes/1000/Math.max(.01,top[0].takes/1000)*k,8);c.restore()});footer(c,X)})}
  add(4,`The model has ${W} winning ${Math.round(Wn/10)}% of the time. So who you got?`,(c,p,L)=>{paper(c);const k=ease(p*3);c.save();c.globalAlpha=k;card(c,110,520,400,520);logo(c,L,g.a,310,740,300);txt(c,X.sa?String(X.sa):X.ra?"#"+X.ra:an,310,990,70,X.ca);card(c,570,520,400,520);logo(c,L,g.h,770,740,300);txt(c,X.sh?String(X.sh):X.rh?"#"+X.rh:hn,770,990,70,X.ch);c.restore();
    txt(c,"WHO YOU GOT?",VW/2,1250,130,INK,{a:ease(p*3-1)});txt(c,`MODEL: ${TM(W).abbr} WINS ${Math.round(Wn/10)}%`,VW/2,1340,46,SUB,{f:FONT_B,w:"700",a:ease(p*3-1.4)});footer(c,X)});
  return S}

/* ---------- player + recorder ---------- */
async function prep(g){try{if(typeof d2Load==="function")d2Load()}catch(e){}for(let i=0;i<60&&(typeof D2==="undefined"||!D2||D2.loading);i++)await new Promise(r=>setTimeout(r,100));
  try{await Promise.all(["120px Anton","600 40px Oswald","64px 'Archivo Black'"].map(f=>document.fonts.load(f)))}catch(e){}
  const L={};for(const n of [g.a,g.h]){try{L[n]=await loadImg(n)}catch(e){L[n]=null}}const R=simulate(g),X=ctx(g);SV.bgF=null;SV.bgH=null;try{if(GS.badge&&logoURL("__brand",false))L.__brand=await loadImg("__brand")}catch(e){}try{await headsLoad();for(const p of R.P)L["__p|"+p.n]=await headImg(p.n)}catch(e){}return{R,X,L,S:scenes(g,R,X)}}
function frame(c,S,L,t){let acc=0;for(const s of S){if(t<acc+s.d){const tt=t-acc,p=tt/s.d;s.draw(c,p,L);caption(c,s.cap,s.ad?Math.max(0,Math.min(1,(tt-VO_LEAD)/s.ad)):p);return}acc+=s.d}const s=S[S.length-1];s.draw(c,1,L);caption(c,s.cap,1)}
/* ---------- AI voiceover (ElevenLabs). Reed's own key lives only in this browser (localStorage); it is sent only to api.elevenlabs.io ---------- */
const VO_LEAD=.25,EL="https://api.elevenlabs.io/v1",VOK="rk_el_key",VOV="rk_el_voice",VOON="rk_sv_voice";
const VOICES=[["nPczCjzI2devNBz1zQrb","Brian (deep, narrator)"],["pNInz6obpgDQGcFmaJgB","Adam (deep)"],["iP95p4xoKVk53GoZ742B","Chris (casual)"],["cjVigY5qzO86Huf0OWal","Eric (smooth)"],["CwhRBWXzGAHq8TQ4Fs17","Roger (confident)"],["onwK4e9ZLuTAKqWW03F9","Daniel (broadcast, British)"],["pqHfZKP75CvOlQylNhV4","Bill (older)"],["bIHbv24MWmeRgasZH58o","Will (young)"]];
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};
SV.vo=ls(VOON)==="1";SV.half=ls("rk_sv_half")==="1";SV.voice=ls(VOV)||VOICES[0][0];SV.voices=null;const VOC=new Map();
function actx(){if(!SV.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)throw new Error("This browser can't mix audio.");SV.ac=new A()}return SV.ac}
async function loadVoices(){const key=ls(VOK);if(!key)return;try{const r=await fetch(EL+"/voices",{headers:{"xi-api-key":key}});if(!r.ok)return;const j=await r.json();const v=(j.voices||[]).map(x=>[x.voice_id,x.name+(x.category==="cloned"||x.category==="professional"?" (yours)":"")]);if(v.length){SV.voices=v;opts()}}catch(e){}}
/* free voice: Kokoro-82M (Apache-2.0) through kokoro-js, run in a worker on this device. First use downloads about 90 MB, then the browser caches it. No key, no account, no text leaves the browser. */
const FREE=[["am_michael","Michael (American, warm)"],["am_fenrir","Fenrir (American, energetic)"],["am_puck","Puck (American, upbeat)"],["am_onyx","Onyx (American, deep)"],["af_heart","Heart (American, female)"],["af_bella","Bella (American, female)"],["bm_george","George (British)"],["bm_fable","Fable (British)"]];
SV.eng=ls("rk_sv_eng")||(ls(VOK)?"el":"free");SV.fv=ls("rk_sv_fvoice")||"am_michael";SV.rate=+ls("rk_sv_rate")||1.1;
const KSRC=`let tts=null;const files={};onmessage=async e=>{const d=e.data;try{if(!tts){const m=await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js");tts=await m.KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"q8",device:"wasm",progress_callback:p=>{if(p.status==="progress"&&p.total>1e6)postMessage({pct:Math.round(100*p.loaded/p.total)})}})}postMessage({ready:1});const a=await tts.generate(d.text,{voice:d.voice,speed:d.speed});const f=new Float32Array(a.audio);postMessage({id:d.id,audio:f,rate:a.sampling_rate},[f.buffer])}catch(x){tts=tts||null;postMessage({id:d.id,err:String(x&&x.message||x)})}}`;
let KW=null,KID=0;
function sayFree(text,onp){return new Promise((ok,no)=>{if(!KW)KW=new Worker(URL.createObjectURL(new Blob([KSRC],{type:"text/javascript"})),{type:"module"});const id=++KID,W=KW;const done=()=>{W.removeEventListener("message",h);W.removeEventListener("error",er)};
  const h=e=>{const d=e.data;if(d.pct!=null)return onp("dl",d.pct);if(d.ready)return onp("go");if(d.id!==id)return;done();d.err?no(new Error("The free voice couldn't load ("+d.err.slice(0,120)+"). Check your connection and try again.")):ok(d)};
  const er=()=>{done();KW=null;no(new Error("The free voice couldn't start in this browser. Try Chrome or Safari on a computer."))};W.addEventListener("message",h);W.addEventListener("error",er);W.postMessage({id,text,voice:SV.fv,speed:SV.rate})})}
/* write numbers and records the way they're spoken */
const spoken=t=>String(t).replace(/Miami \(OH\)/g,"Miami of Ohio").replace(/No\. ?(\d+)/g,"number $1").replace(/\b(\d+)[-\u2013](\d+)\b/g,"$1 and $2").replace(/(\d),(\d{3})/g,"$1$2").replace(/(\d+)%/g,"$1 percent").replace(/&/g,"and").replace(/\s+/g," ");
/* trim the silence at both ends so scenes don't drag */
function trimBuf(A,d){const x=d.audio,r=d.rate;let i=0,j=x.length-1;while(i<j&&Math.abs(x[i])<.01)i++;while(j>i&&Math.abs(x[j])<.01)j--;i=Math.max(0,i-Math.floor(r*.03));j=Math.min(x.length,j+Math.floor(r*.12));const y=x.slice(i,j);let q=0,n=0;for(const v of y)if(Math.abs(v)>.02){q+=v*v;n++}const g=n?Math.min(4,.2/Math.sqrt(q/n)):1;for(let k=0;k<y.length;k++){const v=y[k]*g;y[k]=Math.abs(v)<.6?v:Math.sign(v)*(.6+.36*Math.tanh((Math.abs(v)-.6)/.36))}/* even, social-ready loudness without clipping */const b=A.createBuffer(1,Math.max(1,y.length),r);b.getChannelData(0).set(y);return b}
async function speakFree(S){const A=actx();for(let i=0;i<S.length;i++){const s=S[i],ck="free|"+SV.fv+"|"+SV.rate+"|"+s.cap;let buf=VOC.get(ck);if(!buf){const d=await sayFree(spoken(s.cap),(k,p)=>svMsg(k==="dl"?`Getting the free voice ready (first time only)… ${p}%`:`Voicing scene ${i+1} of ${S.length}…`));buf=trimBuf(A,d);VOC.set(ck,buf)}
  s.buf=buf;s.ad=buf.duration;s.d=Math.max(s.base0||4,VO_LEAD+buf.duration+.6)}}
async function speak(S){if(SV.eng!=="el")return speakFree(S);const key=ls(VOK);if(!key)throw new Error("Paste your ElevenLabs API key first (under AI voiceover).");const A=actx();let prev="";
  for(let i=0;i<S.length;i++){const s=S[i],ck=SV.voice+"|"+s.cap;svMsg(`Voicing scene ${i+1} of ${S.length}…`);let buf=VOC.get(ck);
    if(!buf){const r=await fetch(`${EL}/text-to-speech/${encodeURIComponent(SV.voice)}?output_format=mp3_44100_128`,{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json",Accept:"audio/mpeg"},body:JSON.stringify({text:s.cap,model_id:"eleven_turbo_v2_5",previous_text:prev||undefined,next_text:S[i+1]?S[i+1].cap:undefined,voice_settings:{stability:.38,similarity_boost:.8,style:.35,use_speaker_boost:true}})});
      if(!r.ok){let m="";try{const j=await r.json();m=(j.detail&&(j.detail.message||j.detail.status))||""}catch(e){}throw new Error(r.status===401?"ElevenLabs rejected the key. Check it under AI voiceover.":/quota|credit/i.test(m)||r.status===429?"ElevenLabs says you're out of characters (or rate limited). "+m:"ElevenLabs error "+r.status+(m?": "+m:""))}
      buf=await A.decodeAudioData(await r.arrayBuffer());VOC.set(ck,buf)}
    s.buf=buf;s.ad=buf.duration;s.d=Math.max(s.base,VO_LEAD+buf.duration+.6);prev=s.cap}}
/* top-half layout (1080x960): the full scene drawn off-screen, its content band (y 95-1530) scaled into the top half; no captions or footer, so a talking video can sit below in CapCut */
const HW=1080,HH=960,HY0=40,HY1=1532;
function frameHalf(c,S,L,t){if(!SV.off){SV.off=document.createElement("canvas");SV.off.width=VW;SV.off.height=VH}const o=SV.off.getContext("2d");SV.halfNow=true;try{frame(o,S,L,t)}finally{SV.halfNow=false}
  if(!SV.bgH)SV.bgH=mkBg(HW,HH);c.drawImage(SV.bgH,0,0);
  const k=HH/(HY1-HY0),w=VW*k;c.drawImage(SV.off,0,HY0,VW,HY1-HY0,(HW-w)/2,0,w,HH)}
function pickMime(audio){const C=audio?["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/mp4;codecs=avc1,opus","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"]:["video/mp4;codecs=avc1.42E01E","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(const m of C)try{if(window.MediaRecorder&&MediaRecorder.isTypeSupported(m))return m}catch(e){}return null}
async function make(rec){const g=svGame();if(!g){svMsg("Pick a game first.");return}if(SV.busy)return;SV.busy=true;const btn=document.getElementById("svGo"),pb=document.getElementById("svPlay");btn.disabled=true;pb.disabled=true;const vo=SV.vo;let A=null,srcs=[];
  try{if(vo){A=actx();try{await A.resume()}catch(e){}}svMsg("Running 1,000 simulations…");const {R,X,L,S}=await prep(g);if(vo)await speak(S);const total=S.reduce((x,s)=>x+s.d,0);const cv=document.getElementById("svCanvas");const half=SV.half;cv.width=half?HW:VW;cv.height=half?HH:VH;cv.style.aspectRatio=half?"9/8":"9/16";const c=cv.getContext("2d");const draw=t=>half?frameHalf(c,S,L,t):frame(c,S,L,t);
    let dest=null;if(vo){await A.resume();dest=A.createMediaStreamDestination();const gn=A.createGain();gn.gain.value=1;gn.connect(A.destination);gn.connect(dest);SV.gain=gn}
    let mr=null,chunks=[],mime=null;if(rec){mime=pickMime(vo);if(!mime)throw new Error("This browser can't record video. Try Chrome or Safari on a computer.");const vt=cv.captureStream(FPS).getVideoTracks();const st=new MediaStream(vo?[...vt,...dest.stream.getAudioTracks()]:vt);mr=new MediaRecorder(st,{mimeType:mime,videoBitsPerSecond:8e6,audioBitsPerSecond:160000});mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};}
    draw(0);if(mr)mr.start(500);
    svMsg(rec?`Recording ${Math.round(total)} s… keep this tab open and in front.`:`Preview: ${g.a} @ ${g.h} · ${R.hw} ${TM(g.h).abbr} wins, ${R.aw} ${TM(g.a).abbr} wins`);
    const clock=vo?(()=>A.currentTime):(()=>performance.now()/1000);const t0=clock()+.1;
    if(vo){let acc=0;for(const s of S){const n=A.createBufferSource();n.buffer=s.buf;n.connect(SV.gain);n.start(t0+acc+VO_LEAD);srcs.push(n);acc+=s.d}}
    await new Promise(res=>{const step=()=>{const t=Math.max(0,clock()-t0);draw(Math.min(t,total));document.getElementById("svBar").style.width=Math.min(100,100*t/total)+"%";if(t<total+.4)requestAnimationFrame(step);else res()};requestAnimationFrame(step)});
    if(mr){await new Promise(r=>{mr.onstop=r;mr.stop()});const blob=new Blob(chunks,{type:mime.split(";")[0]});if(SV.url)URL.revokeObjectURL(SV.url);SV.url=URL.createObjectURL(blob);SV.ext=/mp4/.test(mime)?"mp4":"webm";
      const a=document.getElementById("svDl");a.href=SV.url;a.download=`sim-video-${TM(g.a).abbr}-at-${TM(g.h).abbr}${half?"-top-half":""}.${SV.ext}`.toLowerCase().replace(/[^a-z0-9.-]+/g,"-");a.hidden=false;
      svMsg(`Done: ${(blob.size/1048576).toFixed(1)} MB ${SV.ext.toUpperCase()}${half?" (top half, 1080×960)":""}, ${Math.round(total)} s${vo?", with voiceover":""}.${SV.ext==="webm"?" This browser saves WebM; for TikTok/Reels use Safari, or convert to MP4.":""}${vo?"":" Add music in TikTok or Instagram."}${/opus/.test(mime)&&SV.ext==="mp4"?" Note: this browser wrote the voice as Opus audio; if TikTok or Instagram rejects the file, make it in Safari, which writes AAC.":""}`)}
  }catch(e){svMsg(String(e&&e.message||e))}finally{for(const n of srcs)try{n.stop()}catch(e){}SV.busy=false;btn.disabled=false;pb.disabled=false}}
/* narration for CapCut / TikTok text-to-speech: timings match a video made with AI voiceover off */
async function narr(kind){const g=svGame();if(!g){svMsg("Pick a game first.");return}try{const {S}=await prep(g);let acc=0;const rows=S.map(s=>{const r={a:acc+VO_LEAD,b:acc+s.base-.2,t:s.cap};acc+=s.base;return r});
  const mm=x=>{const m=Math.floor(x/60),s2=Math.floor(x%60);return m+":"+String(s2).padStart(2,"0")};
  if(kind==="copy"){const txt=`${g.a} @ ${g.h} · Sim video narration (${Math.round(acc)} s)\n\n`+rows.map(r=>`[${mm(r.a)}] ${r.t}`).join("\n");
    try{await navigator.clipboard.writeText(txt);svMsg("Narration copied: one line per scene, with its start time.")}catch(e){const w=document.createElement("textarea");w.value=txt;document.body.appendChild(w);w.select();try{document.execCommand("copy");svMsg("Narration copied.")}catch(x){svMsg("Couldn't copy. Use Save captions instead.")}w.remove()}}
  else{const ts=x=>{const ms=Math.round(x*1000),h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s2=Math.floor(ms/1000)%60;return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s2).padStart(2,"0")},${String(ms%1000).padStart(3,"0")}`};
    const srt=rows.map((r,i)=>`${i+1}\n${ts(r.a)} --> ${ts(r.b)}\n${r.t}\n`).join("\n");const u=URL.createObjectURL(new Blob([srt],{type:"application/x-subrip"}));const a=document.createElement("a");a.href=u;a.download=`sim-video-${TM(g.a).abbr}-at-${TM(g.h).abbr}.srt`.toLowerCase().replace(/[^a-z0-9.-]+/g,"-");document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);svMsg("Captions saved. They line up with a video made with AI voiceover off.")}
}catch(e){svMsg(String(e&&e.message||e))}}
/* players in the video, for the photo list */
function svPlayers(g){const out=[];for(const team of [g.a,g.h])for(const [k,kind] of [["QB","QB"],["RB","RB"],["WR1","WR"]]){const p=starter(team,k,kind);if(p)out.push(p)}return out}
async function addPhoto(name,file){const k=pnk(name);const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(file)});const db=await headsDB();await new Promise(r=>{const tx=db.transaction("h","readwrite");tx.objectStore("h").put(url,k);tx.oncomplete=r;tx.onerror=r});HEADS[k]=url;delete IMG["__hs|"+k]}
async function photoList(){const el=document.getElementById("sv-photos");const g=svGame();if(!el||!g)return;try{d2Load()}catch(e){}for(let i=0;i<60&&(typeof D2==="undefined"||!D2||D2.loading);i++)await new Promise(r=>setTimeout(r,100));try{await headsLoad()}catch(e){}
  const P=svPlayers(g);if(!P.length){el.innerHTML='<span class="small muted">No depth chart for these teams yet.</span>';return}
  el.innerHTML=P.map((p,i)=>{const has=!!HEADS[pnk(p.n)];return `<label class="small" style="display:flex;align-items:center;gap:8px;margin:3px 0;cursor:pointer;text-transform:none;letter-spacing:0;font-weight:400"><input type="file" accept="image/png,image/jpeg,image/webp" hidden data-i="${i}">${has?`<img src="${HEADS[pnk(p.n)]}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover">`:`<span style="width:28px;height:28px;border-radius:50%;border:1px dashed currentColor;display:inline-grid;place-items:center;opacity:.6">+</span>`}<span><b>${p.n.replace(/</g,"&lt;")}</b> · ${TM(p.team).abbr} ${p.kind} — ${has?"photo set (tap to replace)":"add photo"}</span></label>`}).join("");
  el.querySelectorAll("input[type=file]").forEach(inp=>inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;await addPhoto(P[+inp.dataset.i].n,f);photoList()})}
function svMsg(t){const m=document.getElementById("svMsg");if(m)m.textContent=t}
function svGames(){let G=[];try{G=allGames()}catch(e){try{G=games()}catch(x){}}return G.filter(g=>g&&g.a&&g.h&&g.model!=null&&!g.done&&!g.final)}
function svGame(){return svGames().find(g=>String(g.id)===String(SV.game))}
function panel(){let p=document.getElementById("svPanel");if(p)return p;const host=document.getElementById("gfxPrev");if(!host||!host.parentNode)return null;p=document.createElement("div");p.id="svPanel";p.hidden=true;p.style.cssText="margin:12px 0";
  p.innerHTML=`<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><canvas id="svCanvas" width="${VW}" height="${VH}" style="width:min(360px,100%);aspect-ratio:9/16;border-radius:14px;background:${PAPER};box-shadow:0 6px 24px rgba(0,0,0,.25)"></canvas>
   <div style="flex:1;min-width:220px"><p class="small muted" style="margin-top:0">A 9:16 video with optional AI voiceover: 1,000 simulations of the game from the model line and total, sim scores, the win grid, tale of the tape, QB/RB/WR matchups from the two-deep, upset alert and who takes over. Same game, same sims every time.</p>
   <div style="height:6px;background:rgba(127,127,127,.25);border-radius:3px;overflow:hidden;margin:10px 0"><div id="svBar" style="height:100%;width:0;background:currentColor;opacity:.7"></div></div>
   <p id="svMsg" class="small"></p><a id="svDl" class="btn primary" hidden>Save video</a></div></div>`;host.parentNode.insertBefore(p,host.nextSibling);return p}
function opts(){const G=svGames();if(!G.some(g=>String(g.id)===String(SV.game)))SV.game=(G[0]&&G[0].id)||"";const o=document.getElementById("gfxOpts");if(!o)return;
  o.innerHTML=G.length?`<label for="sv-game">Game</label><select id="sv-game">${G.map(g=>`<option value="${String(g.id).replace(/"/g,"&quot;")}" ${String(g.id)===String(SV.game)?"selected":""}>${(g.a+" @ "+g.h).replace(/</g,"&lt;")}${g.bowl?" · "+String(g.bowl).replace(/</g,"&lt;"):""}</option>`).join("")}</select>
   <label for="sv-lay">Layout</label><select id="sv-lay"><option value="full" ${SV.half?"":"selected"}>Full screen 9:16 (1080×1920)</option><option value="half" ${SV.half?"selected":""}>Top half (1080×960) — your talking video goes below</option></select>
   <p class="small muted" id="sv-laynote" style="margin:4px 0" ${SV.half?"":"hidden"}>In CapCut: 9:16 canvas, this video on the top half, your video on the bottom half. Captions are left off the graphic so CapCut's captions (or the .srt) can sit on your half.</p>
   <div class="ckrow" ${SV.half?"hidden":""} id="sv-caprow"><label><input type="checkbox" id="sv-cap" ${SV.cap?"checked":""}> Captions</label></div><details style="margin-top:8px"><summary class="small"><b>Player photos</b> — your own uploads only</summary><p class="small muted" style="margin:4px 0">Tap a player to add his photo. Photos stay in this browser (same library as the Carousel headshots). Players without one keep the jersey-number look.</p><div id="sv-photos" class="small muted">Loading players…</div></details>
   <div class="ckrow" style="margin-top:8px"><label><input type="checkbox" id="sv-vo" ${SV.vo?"checked":""}> AI voiceover</label></div>
   <div id="sv-vobox" ${SV.vo?"":"hidden"}><label for="sv-eng">Voice service</label><select id="sv-eng"><option value="free" ${SV.eng!=="el"?"selected":""}>Free voice (no account)</option><option value="el" ${SV.eng==="el"?"selected":""}>ElevenLabs (your API key)</option></select>
   ${SV.eng!=="el"?`<label for="sv-fv">Voice</label><div style="display:flex;gap:8px"><select id="sv-fv" style="flex:1;min-width:0">${FREE.map(([id,n])=>`<option value="${id}" ${id===SV.fv?"selected":""}>${n}</option>`).join("")}</select><button class="btn" id="sv-try" type="button">Hear it</button></div>
    <label for="sv-rate">Speed</label><select id="sv-rate">${[[1,"Normal"],[1.1,"A little faster"],[1.2,"Fast"]].map(([v,n])=>`<option value="${v}" ${v===SV.rate?"selected":""}>${n}</option>`).join("")}</select>
    <p class="small muted" style="margin:4px 0">Runs on your device. The first use downloads about 90 MB, then it's saved in this browser. Voicing a video can take a few minutes on a slower computer. Preview and Make video share the same audio, so it only happens once.</p>`:`<label for="sv-key">ElevenLabs API key</label><input id="sv-key" type="password" style="display:block;width:100%;box-sizing:border-box;margin-bottom:8px" autocomplete="off" spellcheck="false" placeholder="${ls(VOK)?"Saved in this browser · paste to replace":"Paste your key (saved in this browser only)"}">
    <label for="sv-voice">Voice</label><select id="sv-voice">${(SV.voices||VOICES).map(([id,n])=>`<option value="${id}" ${id===SV.voice?"selected":""}>${String(n).replace(/</g,"&lt;")}</option>`).join("")}</select>
    <p class="small muted" style="margin:4px 0">Each new video uses about 700–900 characters of your ElevenLabs quota. Preview and Make video on the same game and voice reuse the audio.</p>${ls(VOK)?'<button class="btn" id="sv-keyx" type="button" style="font-size:12px;padding:4px 10px">Forget key</button>':''}`}</div><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="svPlay" type="button">Preview</button><button class="btn primary" id="svGo" type="button">Make video</button></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" id="svScript" type="button">Copy narration script</button><button class="btn" id="svSrt" type="button">Save captions (.srt)</button></div><p class="small muted" style="margin:4px 0 0">Prefer a CapCut voice? Make the video with AI voiceover off, import it and the .srt (Captions › Import), select the captions, then Text to speech.</p>`:`<p class="small muted">No upcoming games with a model line right now.</p>`;
  const s=document.getElementById("sv-game");if(s)s.onchange=()=>{SV.game=s.value;const a=document.getElementById("svDl");if(a)a.hidden=true;photoList()};const cb=document.getElementById("sv-cap");if(cb)cb.onchange=()=>{SV.cap=cb.checked};const ly=document.getElementById("sv-lay");if(ly)ly.onchange=()=>{SV.half=ly.value==="half";ls("rk_sv_half",SV.half?"1":"0");document.getElementById("sv-laynote").hidden=!SV.half;document.getElementById("sv-caprow").hidden=SV.half;const a=document.getElementById("svDl");if(a)a.hidden=true};const vb=document.getElementById("sv-vo");if(vb)vb.onchange=()=>{SV.vo=vb.checked;ls(VOON,SV.vo?"1":"0");document.getElementById("sv-vobox").hidden=!SV.vo;if(SV.vo)try{actx()}catch(e){}};
  const en=document.getElementById("sv-eng");if(en)en.onchange=()=>{SV.eng=en.value;ls("rk_sv_eng",SV.eng);opts()};
  const fv=document.getElementById("sv-fv");if(fv)fv.onchange=()=>{SV.fv=fv.value;ls("rk_sv_fvoice",SV.fv)};const rt=document.getElementById("sv-rate");if(rt)rt.onchange=()=>{SV.rate=+rt.value;ls("rk_sv_rate",SV.rate)};
  const ty=document.getElementById("sv-try");if(ty)ty.onclick=async()=>{const p=panel();if(p)p.hidden=false;ty.disabled=true;try{const A=actx();A.resume();const d=await sayFree("We ran this one through the model one thousand times. So, who you got?",(k,q)=>svMsg(k==="dl"?`Getting the free voice ready (first time only)… ${q}%`:"Voicing a sample…"));const n=A.createBufferSource();n.buffer=trimBuf(A,d);n.connect(A.destination);n.start();svMsg("Playing the sample.")}catch(e){svMsg(String(e&&e.message||e))}finally{ty.disabled=false}};
  const ki=document.getElementById("sv-key");if(ki)ki.onchange=()=>{const v=ki.value.trim();if(v){ls(VOK,v);ki.value="";svMsg("Key saved in this browser.");SV.voices=null;loadVoices();opts()}};
  const kx=document.getElementById("sv-keyx");if(kx)kx.onclick=()=>{ls(VOK,null);SV.voices=null;opts();svMsg("Key removed from this browser.")};
  const vs=document.getElementById("sv-voice");if(vs)vs.onchange=()=>{SV.voice=vs.value;ls(VOV,SV.voice)};
  const sb=document.getElementById("svScript");if(sb)sb.onclick=()=>narr("copy");const sr=document.getElementById("svSrt");if(sr)sr.onclick=()=>narr("srt");
  photoList();if(SV.vo&&SV.eng==="el"&&ls(VOK)&&!SV.voices&&!SV.vl){SV.vl=1;loadVoices()}
  const pl=document.getElementById("svPlay");if(pl)pl.onclick=()=>{const p=panel();if(p)p.hidden=false;make(false)};const go=document.getElementById("svGo");if(go)go.onclick=()=>{const p=panel();if(p)p.hidden=false;make(true)}}
function install(){if(typeof GT==="undefined"||typeof renderGfxOpts!=="function")return false;if(!GT.some(t=>t.k==="simvid"))GT.push({k:"simvid",n:"Sim video",d:"1,000 sims of a game, as a 9:16 video"});try{if(typeof SDEF!=="undefined"&&!SDEF.simvid)SDEF.simvid=["story"];if(typeof TDEF!=="undefined"&&!TDEF.simvid)TDEF.simvid=THEMES.lftg?"lftg":(TDEF.matchup||Object.values(TDEF)[0])}catch(e){}
  const orig=renderGfxOpts;window.renderGfxOpts=renderGfxOpts=function(soft){const p=document.getElementById("svPanel");const on=typeof gsel!=="undefined"&&gsel==="simvid";if(p)p.hidden=!on;const b=document.getElementById("gfxBuild");if(b)b.hidden=on;if(on){if(soft&&document.activeElement&&document.getElementById("gfxOpts").contains(document.activeElement))return;return opts()}return orig.apply(this,arguments)};
  try{renderGfxTypes()}catch(e){}return true}
window.SIMVID={starter,simulate,scenes,ctx,frame,prep};
if(!install()){let n=0;const iv=setInterval(()=>{if(install()||++n>100)clearInterval(iv)},200)}
})();
