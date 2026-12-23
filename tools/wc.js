/* What changed: compares two versions of a game and explains a move in our line, using only what the model itself recorded. Same code runs in the pipeline and in tests. */
const WC=(()=>{
const parse=note=>{const o={};const m=/Injury adjustment in the model line: (.*?)\)\.(?: |$)/.exec(String(note||""));if(!m)return o;for(const part of (m[1]+")").split(" · ")){const q=/^(.*?) −[\d.]+ \((.*)\)$/.exec(part);if(!q)continue;o[q[1]]={};for(const x of q[2].split("; ")){const i=x.lastIndexOf(", ");if(i>0)o[q[1]][x.slice(0,i)]=x.slice(i+2)}}return o};
const coach=note=>{const m=/Coaching-change adjustment in the model line: (.*?\))\./.exec(String(note||""));return m?m[1]:""};
const slim=g=>({m:g.model,k:g.k,a:g.a,h:g.h,mk:g.mkt,i:g.inj||null,c:g.ca||null,r:[g.m34,g.mf],n:/adjustment in the model/.test(g.note||"")?g.note:""});
function why(p,g){const W=[],A=parse(p.n),B=parse(g.n);const d=(o,s)=>o?+(o[s]||0):0;
  for(const [t,s] of [[g.a,"a"],[g.h,"h"]]){const dv=d(g.i,s)-d(p.i,s);if(Math.abs(dv)>=.05){const x=A[t]||{},y=B[t]||{},L=[];for(const n in y)if(!x[n])L.push(n+" ("+y[n]+")");else if(x[n]!==y[n])L.push(n+" ("+x[n]+" to "+y[n]+")");for(const n in x)if(!y[n])L.push(n+(" (no longer counted)"));W.push({k:"inj",t,v:Math.round(-dv*10)/10,x:L.length?L.slice(0,5).join(", "):"injury report updated"})}
    const cv=d(g.c,s)-d(p.c,s);if(Math.abs(cv)>=.05){const m=coach(cv>0?g.n:p.n).split(" · ").find(z=>z.startsWith(t));const r=m&&/\((.*)\)/.exec(m);W.push({k:"coach",t,v:Math.round(-cv*10)/10,x:r?r[1]:"coaching-change adjustment updated"})}}
  if(!W.length){if(p.r.join()!==g.r.join())W.push({k:"rate",x:"team ratings updated with new results"});if(p.mk!=null&&g.mk!=null&&Math.abs(g.mk-p.mk)>=.5)W.push({k:"mkt",x:"the betting market moved, which is a small part of our line"});if(!W.length)W.push({k:"other",x:"model inputs refreshed"})}return W}
/* st = {u,items,s}; G = game docs; t = ISO time. A move under 0.3 is held until it adds up. */
function step(st,G,t){st=st||{};st.items=st.items||[];st.s=st.s||{};let n=0;const now=Date.parse(t);for(const g of G){if(!g||g.id==null||g.model==null)continue;const id=String(g.id);if(g.done||!(Date.parse(g.k)>now)){delete st.s[id];continue}const y=slim(g),p=st.s[id];if(!p){st.s[id]=y;continue}if(Math.abs(y.m-p.m)>=.3){st.items.unshift({t,id,a:g.a,h:g.h,f:p.m,v:y.m,w:why(p,y)});st.s[id]=y;n++}}
  st.items=st.items.filter(x=>now-Date.parse(x.t)<21*864e5).slice(0,250);if(n||!st.u)st.u=t;return n}
return{step,parse,coach,why,slim}})();
