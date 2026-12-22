/* Geometric team logos (Dec 22, 2026): flat color cut into angular facets, a crisp eight-sided outline and a hard-edged drop, no shine. */
function logoGeo(i,w,h,brd){const key=`geo${Math.round(w)}x${Math.round(h)}|${brd?1:0}`;i._fx=i._fx||{};if(i._fx[key])return i._fx[key];const k=2,W0=Math.max(1,Math.round(w*k)),H0=Math.max(1,Math.round(h*k)),sz=Math.max(w,h)*k;const t=brd?Math.max(2.4,sz*.03):0,t2=Math.max(1.6,sz*.016),dep=Math.max(3,sz*.045),pad=Math.ceil(t+t2+2);
  const cw=W0+2*pad+Math.ceil(dep),ch=H0+2*pad+Math.ceil(dep),mk=()=>{const c=document.createElement("canvas");c.width=cw;c.height=ch;return c};const sil=logoSil(i),dirs=[[1,0],[.71,.71],[0,1],[-.71,.71],[-1,0],[-.71,-.71],[0,-1],[.71,-.71]];
  const grow=(r,col)=>{const c=mk(),x=c.getContext("2d");for(const f of r>6?[1,.6,.3]:[1,.5])for(const [a,b] of dirs)x.drawImage(sil,pad+a*r*f,pad+b*r*f,W0,H0);x.drawImage(sil,pad,pad,W0,H0);x.globalCompositeOperation="source-in";x.fillStyle=col;x.fillRect(0,0,cw,ch);return c};
  const out=mk(),o=out.getContext("2d");const dark=grow(t+t2,"#0b0f14");const st=Math.max(2,Math.ceil(dep/1.5));for(let n=st;n>=0;n--)o.drawImage(dark,dep*n/st,dep*n/st);if(t)o.drawImage(grow(t,"#ffffff"),0,0);
  const lg=mk(),x=lg.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(i,pad,pad,W0,H0);x.globalCompositeOperation="source-atop";
  /* triangle mesh over the mark: each facet gets one flat shade, lighter up-left and darker down-right */
  const N=5,s=Math.max(W0,H0)/N,P=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453,u=q-Math.floor(q),v2=Math.sin(a*269.5+b*183.3)*43758.5453,v=v2-Math.floor(v2);return[pad+(a+(u-.5)*.62)*s,pad+(b+(v-.5)*.62)*s]};
  const tri=(A,B,C,n)=>{const q=Math.sin(n*78.233)*43758.5453,u=q-Math.floor(q);const mx=(A[0]+B[0]+C[0])/3/cw,my=(A[1]+B[1]+C[1])/3/ch;const v=(u-.5)*.38+(.5-(mx+my)/2)*.24;x.fillStyle=v>0?`rgba(255,255,255,${(v*1.0).toFixed(3)})`:`rgba(4,8,14,${(-v*1.35).toFixed(3)})`;x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.lineTo(C[0],C[1]);x.closePath();x.fill()};
  let n=1;for(let a=-1;a<=N;a++)for(let b=-1;b<=N;b++){const p=P(a,b),q=P(a+1,b),r=P(a,b+1),z=P(a+1,b+1);if((a+b)%2){tri(p,q,z,n++);tri(p,r,z,n++)}else{tri(p,q,r,n++);tri(q,r,z,n++)}}
  o.drawImage(lg,0,0);const res={cv:out,pad:pad/k,k};i._fx[key]=res;return res}
const geoOn=()=>(typeof GS==="undefined"||(GS.logo3d!==false&&(GS.logoStyle||"geo")==="geo"));
