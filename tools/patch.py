import re,subprocess,json
js0=open('/home/claude/gameblocks/gb.js').read();css0=open('/home/claude/gameblocks/gb.css').read()
for p in ['/home/claude/lftg-feed/index.html','/home/claude/lftg-feed/reed.html']:
    s=open(p).read()
    # BRAND
    js,css=(js0,css0) if p.endswith('reed.html') else (js0.replace('RKR','LFTG').replace('Reed’s Picks','Best bets').replace('Reed’s Pick','Best Bet'),css0.replace('color:#0b0f14','color:#fff'))
    def R(a,b,n=1):
        global s
        assert s.count(a)==n,(p,a[:80],s.count(a)); s=s.replace(a,b)
    if '/*GBCSS*/' not in s:
        i=s.index('</style>',s.index('.mxdd{margin-top'));s=s[:i]+'\n/*GBCSS*/\n/*GBCSSEND*/\n'+s[i:]
        R('renderArchive(BW);return}const q=$("boardQ")','renderArchive(BW);return}if(window.GBK){GBK.board();return}const q=$("boardQ")')
        R('function renderMuList(){','function renderMuList(){if(window.GBK){GBK.list();return}')
        R('return hd+`<button class="row arc"','if(window.GBK)return GBK.arc(g,d,{meta:rt?meta.slice(1):meta,riv:rt||"",bets:bb});return hd+`<button class="row arc"')
        R('  const html=G.map(g=>{const key=g.a+"|"+g.h,ln=LN[key]','  const arcOne=g=>{const key=g.a+"|"+g.h,ln=LN[key]')
        R('<div class="bx" id="bx_${esc(g.eid)}" hidden></div>`}).join("");','<div class="bx" id="bx_${esc(g.eid)}" hidden></div>`};const html=window.GBK?GBK.arcList(G,arcOne):G.map(arcOne).join("");')
        R('  el.innerHTML=`<p class="arcNote">${note}</p>`+(html||`<div class="status">No games match.</div>`)}','  const out_=`<p class="arcNote">${note}</p>`+(html||`<div class="status">No games match.</div>`);if(window.GBK)GBK.put(el,"arc"+w,out_);else el.innerHTML=out_}')
        R('if(b.closest("#v-graphics,#tmTiles,','if(b.closest(".gbh,#v-graphics,#tmTiles,')
        R('document.querySelectorAll("details.mxdd[open] .qbx[data-qbx]")','document.querySelectorAll("details.mxdd[open] .qbx[data-qbx],.gb.open .qbx[data-qbx]")')
        # shared unit-rank table
        i=s.index('  const labs=[["Overall rating rank",0]');j=s.index('  const qs=(g.tp||[]).map',i);blk=s[i:j]
        s=s[:i]+s[j:]
        fn='function muCmp(g){const A=g.as||[],H=g.hs||[],ta=T(g.a),th=T(g.h);\n'+blk+'  return `<h3>Unit ranks (1 = best of ${N})</h3><div class="cmphd"><span>${badge(g.a)} ${esc(ta.abbr)}</span><span>${esc(th.abbr)} ${badge(g.h)}</span></div><div class="cmp">${cmp}</div>`}\n'
        i=s.index('function openMatchup0(id){');s=s[:i]+fn+s[i:]
        R('<h3>Unit ranks (1 = best of ${N})</h3><div class="cmp">${cmp}</div>\n   ${muBreakdown(g)}','${muCmp(g)}\n   ${muBreakdown(g)}\n   ${window.GBK?`<h3 style="margin-top:18px">Matchup simulator</h3><div id="muSim"></div>`:""}')
        R('$("muIndex").hidden=true;$("muDetail").hidden=false;','if(window.GBK&&$("muSim"))GBK.simUI($("muSim"),g);$("muIndex").hidden=true;$("muDetail").hidden=false;')
        R('<p class="muted small">Tap a game for show notes: index line, unit ranks for both teams and talking points.</p>','<p class="muted small">Tap a game for the full breakdown: win chance, unit ranks, key players, talking points and a simulator.</p>')
        i=s.index('<script>/* ===== Sim video (Dec 19');s=s[:i]+'<script>/*GBJS*/</script>\n'+s[i:]
    if 'const spk_=' not in s:
        R('if(LIVEL&&LIVEL.h&&LIVEL.h[g.id])sp=`<div class="mxsp">${llSpark(LIVEL.h[g.id],g.model)}','const spk_=LIVEL&&LIVEL.h&&LIVEL.h[g.id]?llSpark(LIVEL.h[g.id],g.model):"";if(spk_)sp=`<div class="mxsp">${spk_}')
        R('${pj||`<span class="muted">—</span>`}','${pj}')
    if 'GBK.props(' not in s.split('<script>/*GBJS*/')[0]: # PPBLOCKS
        R('  L.innerHTML=items.length?items.map(({x,mks,best,np})=>{const mk=ppMk','  const rowOf_=({x,mks,best,np})=>{const mk=ppMk')
        R('<div class="ppb">${ppDetail(x)}</div></details>`}).join(""):`<p class="muted">No players match.</p>`;','<div class="ppb">${ppDetail(x)}</div></details>`};if(srt==="game"&&window.GBK){GBK.props(L,items,rowOf_,hasLines);try{renderPropGrades()}catch(e){}renderPropRec();return}L._ps=null;L.classList.remove("gbList");\n  L.innerHTML=items.length?items.slice(0,150).map(rowOf_).join(""):`<p class="muted">No players match.</p>`;try{renderPropGrades()}catch(e){}')
        R('  items=items.slice(0,150);\n','')
        R('  const P=ppPlayers();const ev=[];if(hasLines)','  const gOpen_=(PP.g||[]).map(p=>window.GBK?GBK.propOpen(p):true);const P=ppPlayers().filter(x=>gOpen_[x.gi]);const ev=[];if(hasLines)')
        R('<div class="s">${PP.g.length} games</div>','<div class="s">${gOpen_.filter(Boolean).length} games left to play</div>')
        R('<option value="edge">Sort: best edge</option><option value="proj">Sort: projection</option><option value="game">Sort: game</option>','<option value="game">View: by game</option><option value="edge">List: best edge</option><option value="proj">List: projection</option>')
        R('</span> `:"")+`Projections for every starting QB','</span> `:"")+`Updated ${new Date(PP.u).toLocaleString([], {weekday:"short",hour:"numeric",minute:"2-digit"})}.${hasLines?" Best price across 10 books.":""} Tap a game for every player, or a player to check your own line.<details class="ppHow"><summary>How the projections and plays work</summary><p>Projections for every starting QB')
        R("type the line you see to get the model's read.`}`;","type the line you see to get the model's read.`}</p></details>`;")
        R('for(const x of PPG.list)M[pgKey(x[0],x[2])]','for(const x of PPG.list)if(!PP||!PP.g||!x[10]||PP.g.some(q=>String(q[0])===String(x[10])))M[pgKey(x[0],x[2])]')
        R('function renderPropGrades(){const el=$("pgBody");if(!el)return;','function renderPropGrades(){const el=$("pgBody");if(!el)return;try{if(PP&&PP.gr&&PP.gr.list&&(!PPG||!(Date.parse(PPG.u)>Date.parse(PP.gr.u))))PPG=PP.gr}catch(e){}')
        # tighter player rows
    # ---- app layer (home, bracket simulator, share, fan picks, install, speed) ----
    LF=not p.endswith('reed.html')
    if '/*APPJS*/' not in s:
        ic='<svg viewBox="0 0 24 24">'
        R('<nav class="tabs" aria-label="Sections">\n','<nav class="tabs" aria-label="Sections">\n  <a href="#home" data-v="home">'+ic+'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>Home</a>\n')
        i=s.index('</nav>',s.index('<nav class="tabs"'));s=s[:i]+'  <a role="button" href="#menu" data-ax="more">'+ic+'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>More</a>\n'+s[i:]
        rv=re.search(r'<section class="view" id="v-bracket">\s*(<div class="controls".*?</div>)',s).group(1)
        rv2=rv.replace('btn primary" href="#bracket"','btn" href="#bracket"')
        rv2=rv2[:-6]+'<a class="btn primary" href="#bracketsim">Bracket simulator</a></div>'
        sec='<section class="view" id="v-home"><div id="axHome"><div class="status">Loading…</div></div></section>\n\n  <section class="view" id="v-bracketsim">\n    '+rv2+'\n    <h1>Bracket simulator</h1>\n    <p class="muted small">Tap a team to send it through, simulate one game, or play out the whole playoff.</p>\n    <div id="bsOut"><div class="status">Loading…</div></div>\n  </section>\n\n  <section class="view" id="v-app">\n    <h1>Get the app</h1>\n    <div id="apBody"></div>\n  </section>\n\n  '
        s=s.replace('<section class="view" id="v-bets">',sec+'<section class="view" id="v-bets">',1)
        s=re.sub(r'(<a class="btn(?: primary)?" href="#bracket">CFP bracket</a>)(?!<a class="btn primary" href="#bracketsim">)',r'\1<a class="btn" href="#bracketsim">Bracket simulator</a>',s)
        R('<p class="muted small" id="pkSub"></p>','<p class="muted small" id="pkSub"></p>\n    <div id="fanBox"></div>')
        R('function route(){let v=(location.hash||"#bets").slice(1);','function defView(){try{return localStorage.getItem("rk_myteam")||matchMedia("(display-mode:standalone)").matches?"#home":"#bets"}catch(e){return "#bets"}}\nfunction route(){let v=(location.hash||defView()).slice(1);')
        R('v==="bracket"||v==="proj"||v==="computers"','v==="bracket"||v==="bracketsim"||v==="proj"||v==="computers"')
        R('a.toggleAttribute("aria-current",a.dataset.v===nv))}','{if(a.dataset.v===nv)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});if(window.APPX)try{APPX.view(v)}catch(e){console.log(e)}}')
        s=s.replace('document.querySelectorAll("nav.tabs a").forEach(a=>{if(a.dataset.v===nv)','document.querySelectorAll("nav.tabs a").forEach(a=>{if(a.dataset.v===nv)')
        R('renderLogoStatus();renderPredict(true)})}','renderLogoStatus();renderPredict(true);try{if(window.APPX)APPX.render()}catch(e){console.log(e)}})}')
        R('function renderPickem(){const el=$("pkGames");if(!el)return;','function renderPickem(){const el=$("pkGames");if(!el)return;if(isViewer()&&window.APPX){APPX.beat();return}')
        # update check: headers only, not a second copy of the page
        R('const r=await fetch(location.pathname+"?_v="+Date.now(),{cache:"no-store"});if(!r.ok)return;const t=await r.text();let h=0;for(let i=0;i<t.length;i+=7)h=(h*31+t.charCodeAt(i))|0;','const r=await fetch(location.pathname+"?_v="+Date.now(),{method:"HEAD",cache:"no-store"});if(!r.ok)return;const h=r.headers.get("last-modified")||r.headers.get("etag");if(!h)return;')
        # small logos on badges; full size only on graphics
        R('const t=T(n),u=logoURL(n,false);return `<span class="tb','const t=T(n),u=smLogo(logoURL(n,false));return `<span class="tb')
        R('function badge(n,lg){','const smLogo=u=>{const m=u&&/^https:\\/\\/a\\.espncdn\\.com(\\/i\\/teamlogos\\/ncaa\\/500\\/\\d+\\.png)$/.exec(u);return m?"https://a.espncdn.com/combiner/i?img="+m[1]+"&w=144&h=144":u};\nfunction badge(n,lg){')
        R('<img src="${u}" alt="" data-n="${esc(n)}"></span>`:esc(t.abbr)}</span>`}','<img src="${u}" alt="" data-n="${esc(n)}"${/^https/.test(u)?\' crossorigin="anonymous"\':""}></span>`:esc(t.abbr)}</span>`}')
        # header mark + icons
        u0='brand.png?v=1' if LF else 'rk-logo.png?v=1'
        i=s.index('function brandMark(){');j=s.index('\n',i);b=s[i:j]
        k0=b.index('try{for(const r of ["icon"');k1=b.index('}catch(e){}',k0)+len('}catch(e){}')
        b=b[:k0]+b[k1:];b=b.replace('const u="'+u0+'"','const u="mark-96.png"');s=s[:i]+b+s[j:]
        if LF: R('<title>LFTG','<link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><title>LFTG')
        else: R('<link rel="apple-touch-icon" href="rk-logo.png?v=1"><link rel="icon" href="rk-logo.png?v=1">','<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">')
        R('<link rel="preconnect" href="https://fonts.googleapis.com">','<link rel="manifest" href="manifest.webmanifest"><link rel="preconnect" href="https://raw.githubusercontent.com" crossorigin><link rel="preconnect" href="https://fonts.googleapis.com">')
        # fonts: page fonts now, the 15 graphics fonts only when a graphic is drawn
        m=re.search(r'<link href="(https://fonts\.googleapis\.com/css2\?[^"]+)" rel="stylesheet">',s);full=m.group(1);cut=full.index('&family=Bebas+Neue')
        gfx='https://fonts.googleapis.com/css2?'+full[cut+1:]
        s=s.replace(full,full[:cut]+'&display=swap',1)
        R('async function loadPicked(){','let GFXF=null;function gfxFonts(){return GFXF||(GFXF=new Promise(r=>{const l=document.createElement("link");l.rel="stylesheet";l.href="'+gfx+'";l.onload=l.onerror=()=>r();document.head.appendChild(l);setTimeout(r,6000)}))}\nasync function loadPicked(){await gfxFonts();')
        # saved data: paint from the last visit at once, keep working offline
        R('function dfetch(u,o){if(PUB&&/^data\\//.test(u))return ghApi("files/"+u.slice(5));return fetch(u,o)}','''const DK=f=>"https://data.local/"+f;
async function dSave(f,r){try{if(!r||!r.ok||!window.caches)return r;const c=r.clone();const b=await c.blob();const C=await caches.open("rk-data");await C.put(DK(f),new Response(b,{headers:{"content-type":"application/json"}}))}catch(e){}return r}
async function dSaved(f){try{if(!window.caches)return null;const C=await caches.open("rk-data");return (await C.match(DK(f)))||null}catch(e){return null}}
function dfetch(u,o){if(PUB&&/^data\\//.test(u)){const f="files/"+u.slice(5);return ghApi(f).then(r=>{if(r&&r.ok){dSave(f,r.clone());return r}if(r&&r.status===404)return r;return dSaved(f).then(x=>x||r)}).catch(e=>dSaved(f).then(x=>{if(x)return x;throw e}))}return fetch(u,o)}''')
        R('const load=async f=>{try{const r=await ghApi(f);if(!r||!r.ok)return false;const b=await r.json();','const load=async (f,old)=>{try{const r=old||await ghApi(f);if(!r||!r.ok)return false;if(old&&lastT[f])return false;if(!old)dSave(f,r.clone());const b=await r.json();if(old&&lastT[f])return false;')
        R('if(!b||!b.docs)return false;lastT[f]=Date.now();','if(!b||!b.docs)return false;if(!old)lastT[f]=Date.now();')
        R('const ready=Promise.all([first(),load("live.json")]);','dSaved("core.json").then(x=>x&&load("core.json",x));\n  const ready=Promise.all([first(),load("live.json")]);')
        # analytics after the page is up
        s=s.replace('<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KZ9S8726"></script>','<script>addEventListener("load",function(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=GTM-KZ9S8726";document.head.appendChild(s)})</script>')
        i=s.index('<script>/*GBJS*/');j=s.index('</script>',i)+9;s=s[:j]+'<script>/*APPJS*/</script>'+s[j:]
    import json
    aj=open('/home/claude/gameblocks/app.js').read();qr=json.load(open('/home/claude/gameblocks/qr.json'));aj=aj.replace('/*QR*/""',json.dumps(qr['lf' if LF else 'rk']).replace('</','<\\/'))
    if LF:
        i=aj.index('const BR={');j=aj.index('/*BRAND*/');aj=aj[:i]+'const BR={name:"LFTG PERFORMANCE INDEX",site:"lftgcfb.app",handle:"@LFTGCFB",beat:"Beat the Model",c1:"#081040",c2:"#1534c4",ac:"#9fbcff",base:"https://lftgcfb.app/"};'+aj[j:]
        aj=aj.replace("const PICKNAME=\"Reed's Pick\"",'const PICKNAME="Best Bet"')
    css=css+open('/home/claude/gameblocks/app.css').read()+open('/home/claude/gameblocks/fx.css').read().replace('/*SITE*/','')
    aj=open('/home/claude/gameblocks/fx.js').read()+open('/home/claude/gameblocks/clip.js').read()+aj
    # ---- speed (Dec 22): logos drawn ahead of time, pages built only when opened ----
    if '/*LZ*/' not in s:
        LJ=json.load(open('/home/claude/gameblocks/logos.json'))
        R('function badge(n,lg){const t=T(n),u=smLogo(logoURL(n,false));','const LG3=new Set('+json.dumps(LJ['t'],separators=(',',':'))+'),LGC=new Set('+json.dumps(LJ['c'],separators=(',',':'))+');\n/* ready-made 3D logo file for a team, when there is one */\nconst lg3=n=>{if(!PUB||document.documentElement.classList.contains("lg-no3d")||document.documentElement.classList.contains("lg-noborder"))return null;const id=S.espn&&S.espn.t&&S.espn.t[n];return id&&LG3.has(+id)?"logos/"+id+".webp":null};\ndocument.addEventListener("error",e=>{const i=e.target;if(i&&i.tagName==="IMG"&&i.dataset.n&&/logos\\/\\d+\\.webp/.test(i.src)){const u=smLogo(logoURL(i.dataset.n,false));if(u){i.src=u;if(i.parentNode)i.parentNode.style.setProperty("--u",`url(\'${u}\')`)}}},true);\nfunction badge(n,lg){const t=T(n),s3=lg3(n),u=s3||smLogo(logoURL(n,false));')
        R('data-n="${esc(n)}"${/^https/.test(u)?\' crossorigin="anonymous"\':""}','data-n="${esc(n)}"${s3?\' data-t="1" decoding="async"\':/^https/.test(u)?\' crossorigin="anonymous"\':""}')
        i=s.index('const cchip=c=>{if(!c)return "";const id=logoURL("conf|"+c,false);');s=s.replace('const cchip=c=>{if(!c)return "";const id=logoURL("conf|"+c,false);','const cchip=c=>{if(!c)return "";const id=PUB&&LGC.has(CONFESPN[c])?"logos/c"+CONFESPN[c]+".webp":logoURL("conf|"+c,false);',1)
        i=s.index('/* games not played yet show') if '/* games not played yet show' in s else s.index('let rq=0;function renderAll(){')
        LZ={'renderBets':['bets'],'renderUpsets':['bets','record'],'renderBoard':['board'],'renderMuList':['matchups'],'renderRatings':['ratings','computers'],'renderProj':['proj'],'renderNotes':['notes'],'renderPickem':['pickem'],'renderLive':['live'],'renderLiveBoard':['live'],'renderLiveLog':['live'],'renderTotals':['totals'],'renderG6':['g6'],'renderPotw':['potw'],'renderRundown':['rundown'],'renderTeams':['teams'],'renderInjBoard':['teams'],'renderMood':['teams'],'renderCarTeam':['teams'],'cgTeamCard':['teams'],'renderPre':['teams'],'renderParlays':['parlays'],'renderRecord':['record'],'renderMethod':['method'],'renderGfxOpts':['graphics'],'renderLogoStatus':['graphics'],'renderPredict':['predict'],'renderProps':['props'],'renderPropGrades':['props'],'renderPropParlays':['propparlays']}
        code='/*LZ*/\n/* a page is built when it is opened, and refreshed only while it is on screen; until then its update waits here */\nconst LZQ=new Map();let LZR=null;\nfunction lz(vs,f){return function(){const h=location.hash.slice(1);if(vs.some(v=>v===h||$("v-"+v)?.classList.contains("on"))){if(LZR&&LZR.has(f)&&!arguments.length)return;LZQ.delete(f);return f.apply(this,arguments)}LZQ.set(f,vs)}}\nfunction lzFlush(v){LZR=new Set();for(const [f,vs] of [...LZQ])if(vs.includes(v)){LZQ.delete(f);LZR.add(f);try{f()}catch(e){console.log(e)}}Promise.resolve().then(()=>{LZR=null})}\n'+''.join(f'{k}=lz({json.dumps(v)},{k});' for k,v in LZ.items())+'\n'
        s=s[:i]+code+s[i:]
        R('s.classList.toggle("on",s.id==="v-"+v));if(ANV!==v)','s.classList.toggle("on",s.id==="v-"+v));lzFlush(v);if(ANV!==v)')
    if '/*S3*/' not in s:
        R('<span class="lgx" style="--u:url(\'${u}\')"><img src="${u}" alt="" data-n="${esc(n)}"${s3?','<span class="lgx${s3?" s3":""}" style="${s3?"":`--u:url(\'${u}\')`}"><img src="${u}" alt="" data-n="${esc(n)}"${s3?')
        R('if(u){i.src=u;if(i.parentNode)i.parentNode.style.setProperty','if(u){/*S3*/i.src=u;if(i.parentNode)i.parentNode.classList.remove("s3");if(i.parentNode)i.parentNode.style.setProperty')
        i=s.index('  $("rtBody").innerHTML=R.map(r=>`');j=s.index('.join("");if(bcsOn())renderBcs()}',i)
        s=s[:i]+'  const rows_=R.map(r=>`'+s[i+len('  $("rtBody").innerHTML=R.map(r=>`'):j]+';const tk_=renderRatings.tk={};$("rtBody").innerHTML=rows_.slice(0,30).join("");/* the rest right after the first screen shows */if(rows_.length>30)setTimeout(()=>{if(renderRatings_tk()===tk_)$("rtBody").insertAdjacentHTML("beforeend",rows_.slice(30).join(""))},40);if(bcsOn())renderBcs()}'+s[j+len('.join("");if(bcsOn())renderBcs()}'):]
        s=s.replace('const tk_=renderRatings.tk={};','const tk_=RTK={};').replace('renderRatings_tk()===tk_','RTK===tk_')
        R('function renderRatings(){','let RTK=null;function renderRatings(){')
    if '/*GEO*/' not in s:
        R('function logoFx(i,w,h,brd,d3,alt){','/*GEO*//*GEOEND*/\nfunction logoFx(i,w,h,brd,d3,alt){')
        R('const F=logoFx(i,w,h,brd,d3,!!(typeof gopt!=="undefined"&&gopt.alt&&S.logos&&S.logos[n+"|alt"]));c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=Math.max(4,size*.07);c.shadowOffsetY=Math.max(2,size*.03);','const geo=geoOn();const F=geo?logoGeo(i,w,h,brd):logoFx(i,w,h,brd,d3,!!(typeof gopt!=="undefined"&&gopt.alt&&S.logos&&S.logos[n+"|alt"]));c.save();if(!geo){c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=Math.max(4,size*.07);c.shadowOffsetY=Math.max(2,size*.03)}')
        R('&&!document.documentElement.classList.contains("lg-no3d")){try{const sc=','&&!document.documentElement.classList.contains("lg-no3d")&&!geoOn()){try{const sc=')
        R('?"logos/"+id+".webp":null}','?"logos/"+(geoOn()?"":"3d/")+id+".webp"+(geoOn()?"?g=1":""):null}')
        s=s.replace('/logos\\/\\d+\\.webp/.test(i.src)','/logos\\/(3d\\/)?\\d+\\.webp/.test(i.src)')
        R('d.classList.toggle("lg-no3d",GS.logo3d===false);','d.classList.toggle("lg-no3d",GS.logo3d===false);d.classList.toggle("lg-geo",geoOn());')
        s=s.replace('logoBorder:true,logo3d:true,','logoBorder:true,logo3d:true,logoStyle:"geo",')
        R('${chk("gs-logo3d",GS.logo3d!==false,"3D team logos (depth + shine)")}','<label for="gs-logoStyle">Team logo style</label>${sel("gs-logoStyle",[["geo","Geometric (flat facets)"],["3d","Glossy 3D"],["flat","Plain flat"]],GS.logo3d===false?"flat":GS.logoStyle||"geo")}')
        R('saveGS();if(k==="logo3d"||k==="logoBorder")applyLogoCls();','if(k==="logoStyle")GS.logo3d=v!=="flat";saveGS();if(k==="logoStyle"||k==="logoBorder"){applyLogoCls();for(const n in TRIM)delete TRIM[n];document.querySelectorAll(".tb[data-tm]").forEach(b=>{const x=document.createElement("div");x.innerHTML=badge(b.dataset.tm,b.classList.contains("lg"));b.replaceWith(x.firstChild)})}')
        R('function teamFill(c,n,x,y,w,h){','''/* tile behind a logo: four flat facets of the team color */
const TFC=new Map();function geoTile(c,n,x,y,w,h){const c1=T(n).c1,W=Math.max(2,Math.ceil(w)+2),H=Math.max(2,Math.ceil(h)+2),k=c1+W+"x"+H;let p=TFC.get(k);if(!p){p=document.createElement("canvas");p.width=W;p.height=H;const g=p.getContext("2d");const F=(P,v)=>{g.fillStyle=shade(c1,v);g.beginPath();P.forEach(([a,b],i)=>g[i?"lineTo":"moveTo"](a*W,b*H));g.fill()};g.fillStyle=shade(c1,-.08);g.fillRect(0,0,W,H);F([[0,0],[1,0],[.42,.5]],.13);F([[1,0],[1,1],[.42,.5]],-.2);F([[0,1],[1,1],[.42,.5]],-.33);if(TFC.size>400)TFC.clear();TFC.set(k,p)}const q=c.createPattern(p,"repeat");q.setTransform(new DOMMatrix().translate(x-1,y-1));return q}
function teamFill(c,n,x,y,w,h){if(geoOn()&&w>0&&h>0&&w<4000&&h<4000)return geoTile(c,n,x,y,w,h);''')
        R('style="background:${u?"linear-gradient(160deg,"+t.c1+","+shade(t.c1,-.35)+")":t.c1};color:${fg(t)}"','style="background:${geoOn()?geoBg(t.c1):u?"linear-gradient(160deg,"+t.c1+","+shade(t.c1,-.35)+")":t.c1};color:${fg(t)}"')
        R('function badge(n,lg){','const GBG={};const geoBg=c=>GBG[c]||(GBG[c]=(([a,b,d,e])=>`conic-gradient(from 0deg at 42% 50%,${a} 0 49deg,${b} 49deg 131deg,${d} 131deg 220deg,${e} 220deg 320deg,${a} 320deg)`)([.13,-.2,-.33,-.08].map(v=>shade(c,v))));\nfunction badge(n,lg){')
    i=s.index('/*GEO*/');j=s.index('/*GEOEND*/');s=s[:i]+'/*GEO*/\n'+open('/home/claude/gameblocks/geo.js').read().replace('const geoOn=()=>','function geoOn(){return ').replace('==="geo"));','==="geo"))}')+s[j:]
    if '/*SPD2*/' not in s:
        R('function preRecs(J){const R={};','/*SPD2*/const PRC=new WeakMap();function preRecs(J){if(J&&PRC.has(J))return PRC.get(J);const R=preRecs0(J);if(J)PRC.set(J,R);return R}\nfunction preRecs0(J){const R={};')
        R('const injOut=t=>{try{return injFor(t).L}catch(e){return []}};return (PP.p','const IM=new Map(),injOut=t=>{let m=IM.get(t);if(!m){m=new Map();try{for(const p of injFor(t).L){const k=nk(p.n);if(!m.has(k))m.set(k,p)}}catch(e){}IM.set(t,m)}return m};return (PP.p')
        R('const inj=injOut(team).find(p=>nk(p.n)===nk(r[0]));return {name:r[0]','const inj=injOut(team).get(nk(r[0]));return {name:r[0]')
        R('if(location.hash!=="#parlays")return;try{renderSgpSection()}catch(e){}if(!PP&&!PPL)loadProps().then(()=>{try{renderSgpSection()}catch(e){}});if(Date.now()-SGPRUN>60e3){SGPRUN=Date.now();sgpGrade().then(()=>{try{renderSgpSection()}catch(e){}})}}','if(location.hash!=="#parlays")return;/* price one game at a time so the page stays responsive */const go=async()=>{for(const g of games().filter(isLive)){if(location.hash!=="#parlays")return;try{sgpCalc(g)}catch(e){}await new Promise(r=>setTimeout(r,0))}try{renderSgpSection()}catch(e){}};if(!PP&&!PPL)loadProps().then(go);else go();if(Date.now()-SGPRUN>60e3){SGPRUN=Date.now();sgpGrade().then(go)}}')
        R('el.classList.remove("entering");void el.offsetWidth;','if(el.classList.contains("entering")){el.classList.remove("entering");void el.offsetWidth}')
        R('.view.entering tbody tr:nth-child(-n+18),.view.entering .row:nth-child(-n+14)','.view.entering tbody tr:nth-child(-n+8),.view.entering .row:nth-child(-n+8)')
        R('if(v==="scenarios")try{renderScn()}catch(e){}if(v==="bracket")','if(v==="scenarios")setTimeout(()=>{try{renderScn()}catch(e){}},30);if(v==="bracket")')
        R('function allGames(){','let AGC=null;function allGames(){if(AGC&&AGC[0]===S.games&&AGC[1]===S.board)return AGC[2].slice();const L=allGames0();AGC=[S.games,S.board,L];Promise.resolve().then(()=>{AGC=null});return L.slice()}\nfunction allGames0(){')
    if 'function syncRanks' not in s:
        R('let rq=0;function renderAll(){cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{','/* games not played yet show the current overall rank and rating; finished games keep their pregame numbers */\nfunction syncRanks(){const R=(S.ratings&&S.ratings.rows)||[];if(!R.length)return;const M=new Map(R.map(r=>[r[1],r]));for(const L of [S.games,S.board&&S.board.games])for(const g of L||[]){if(!g||g.done||g.final||Date.parse(g.k)<=Date.now())continue;for(const [t,k] of [[g.a,"as"],[g.h,"hs"]]){const r=M.get(t);if(r&&g[k]&&g[k][0]!=null&&g[k][0]!==r[0]){g[k]=g[k].slice();g[k][0]=r[0];if(g[k][1]!=null)g[k][1]=r[3]}}}}\nlet rq=0;function renderAll(){cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{try{syncRanks()}catch(e){}')
    if 'APPX.vs(' not in s: R('if(window.GBK&&$("muSim"))GBK.simUI($("muSim"),g);','if(window.APPX)APPX.vs(g);if(window.GBK&&$("muSim"))GBK.simUI($("muSim"),g);')
    i=s.index('<script>/*APPJS*/');j=s.index('</script>',i);s=s[:i]+'<script>/*APPJS*/\n'+aj+s[j:]
    i=s.index('/*GBCSS*/');j=s.index('/*GBCSSEND*/');s=s[:i]+'/*GBCSS*/\n'+css+s[j:]
    i=s.index('<script>/*GBJS*/');j=s.index('</script>',i);s=s[:i]+'<script>/*GBJS*/\n'+js+s[j:]
    sv=open('/home/claude/simvid/simvid.js').read();i=s.index('<script>/* ===== Sim video (Dec 19');j=s.index('</script>',i);s=s[:i]+'<script>'+sv+s[j:]
    open(p,'w').write(s)
    for m in re.findall(r'<script>(.*?)</script>',s,re.S):
        open('/tmp/c.js','w').write(m)
        r=subprocess.run(['node','--check','/tmp/c.js'],capture_output=True,text=True)
        if r.returncode: print('FAIL',p,r.stderr[:300])
print('patched')
