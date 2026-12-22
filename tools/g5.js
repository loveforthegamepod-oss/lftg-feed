/* bowl and playoff games arrive with no upset numbers: work them out with the same formula the weekly pipeline uses.
   No "Alert" tier here, because the postseason has no official picks. Finished games are left alone. */
function upsFill(g){try{if(g.ups||g.done||!(g.ps||g.bowl)||g.mkt==null||g.model==null||Math.abs(+g.mkt)<7)return g;
  const aw=+g.mkt<0,dog=aw?g.a:g.h,fav=aw?g.h:g.a,sp=Math.abs(+g.mkt),dm=(aw?1:-1)*(+g.model),r1=x=>Math.round(x*10)/10;/* chance shown = the site projection: on its own the index overrates big underdogs (said 38%, hit 29% on 144 games since 2021) */const idx=r1((isPS(g)?nPhi((aw?1:-1)*projH(g)/15):nPhi(dm/16))*100),vegas=r1(nPhi(-sp/14.75)*100);const why=[];
  if(dm+sp>=3)why.push(dm>0?`Index makes ${dog} a ${r1(dm)}-pt favorite, not a ${sp}-pt dog`:`Index makes ${dog} a ${r1(-dm)}-pt dog, not ${sp}`);
  if(g.as&&g.hs){for(const x of snMis(g)){if(why.length>=3)break;if(x.or==null||x.dr==null)continue;if(x.o===dog&&x.gap>=30)why.push(`${dog}'s ${x.on.toLowerCase()} (#${x.or}) vs ${fav}'s ${x.dn.toLowerCase()} (#${x.dr})`);else if(x.d===dog&&x.gap<=-30)why.push(`${dog}'s ${x.dn.toLowerCase()} (#${x.dr}) vs ${fav}'s ${x.on.toLowerCase()} (#${x.or})`)}
    const dt=(aw?g.as:g.hs)[11],ft=(aw?g.hs:g.as)[11];if(why.length<3&&dt&&ft&&ft-dt>5)why.push(`${dog} has the more talented roster (#${dt} vs #${ft})`)}
  return Object.assign({},g,{ups:{dog,fav,spread:sp,idx,vegas,gap:r1(idx-vegas),tier:idx>=30?"Watch":null,ml:null,why}})}catch(e){return g}}
/* Beat Reed graphic on the public site: your picks from the Beat Reed page, topped up with the biggest open games */
function pkFan(){let F={};try{F=JSON.parse(localStorage.getItem("rk_fan")||"{}")||{}}catch(e){}const me=(String(F.n||"").trim()||"My picks").slice(0,20);return {me,L:Object.entries(F.p||{}).map(([id,p])=>Object.assign({id},p))}}
function pkCard(){const d=pkDoc();if(d&&d.g.length)return d;const {me,L}=pkFan();const now=Date.now();
  const mine=L.filter(p=>p.a&&p.h&&p.l!=null&&(!p.r||now-Date.parse(p.k)<7*864e5)).sort((a,b)=>Date.parse(b.k)-Date.parse(a.k)).slice(0,10);
  const G=mine.map(p=>({id:p.id,a:p.a,h:p.h,line:+p.l,mp:p.m,k:p.k,r:p.r||null}));
  for(const g of games().filter(g=>isLive(g)&&g.mkt!=null&&g.model!=null&&g.as&&g.hs).sort((a,b)=>snScore(b)-snScore(a))){if(G.length>=10)break;if(!G.find(x=>x.id===String(g.id)))G.push({id:String(g.id),a:g.a,h:g.h,line:+g.mkt,mp:pkModelSide(g),k:g.k})}
  G.sort((a,b)=>Date.parse(a.k)-Date.parse(b.k));const p={};if(mine.length){p[me]={};for(const x of mine)p[me][x.id]=x.s}return {wk:pkWk(),g:G,pl:mine.length?[me]:[],p}}
function pkStand2(){const st=pkStandings();if(st.rows.length)return st;const {me,L}=pkFan();const rec=(k,f)=>{const r=[0,0,0];for(const p of L){if(!p.r||!f(p))continue;r[p.r==="p"?2:p.r===p[k]?0:1]++}return r};if(!L.some(p=>p.r))return st;
  const all=()=>true,wk=p=>Date.now()-Date.parse(p.k)<7*864e5;const a=rec("s",all),m=rec("m",all);return {rows:[{n:me,W:a[0],L:a[1],P:a[2],week:rec("s",wk)}],model:{W:m[0],L:m[1],P:m[2],week:rec("m",wk)}}}
