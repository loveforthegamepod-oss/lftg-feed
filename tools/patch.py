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
    aj=open('/home/claude/gameblocks/app.js').read().replace('/*SHARE*/',open('/home/claude/gameblocks/share.js').read()+open('/home/claude/gameblocks/share2.js').read());qr=json.load(open('/home/claude/gameblocks/qr.json'));aj=aj.replace('/*QR*/""',json.dumps(qr['lf' if LF else 'rk']).replace('</','<\\/'))
    if LF:
        i=aj.index('const BR={');j=aj.index('/*BRAND*/');aj=aj[:i]+'const BR={name:"LFTG PERFORMANCE INDEX",site:"lftgcfb.app",handle:"@LFTGCFB",beat:"Beat the Model",c1:"#081040",c2:"#1534c4",ac:"#9fbcff",base:"https://lftgcfb.app/"};'+aj[j:]
        aj=aj.replace("const PICKNAME=\"Reed's Pick\"",'const PICKNAME="Best Bet"')
    if not LF:
        s=re.sub(r'<p class="disclaim"><a href="https://reedknapper\.com/">About Reed Knapper</a>.*?</p>|<footer class="dft">.*?</footer>',lambda m:'<footer class="dft"><div class="fbr"><a class="dfb" href="https://reedknapper.com/"><img src="mark-96.png" alt="" width="48" height="48"><span><b>Reed Knapper</b><small>Ratings &amp; CFB model</small></span></a><nav class="fso" aria-label="Social links"><a href="https://www.youtube.com/@ReedKnapperCFB" target="_blank" rel="noopener" aria-label="Reed Knapper on YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a><a href="https://x.com/ReedKnapperCFB" target="_blank" rel="noopener" aria-label="Reed Knapper on X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg></a><a href="https://www.instagram.com/reedknappercfb/" target="_blank" rel="noopener" aria-label="Reed Knapper on Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></a><a href="https://www.tiktok.com/@reedknappercfb" target="_blank" rel="noopener" aria-label="Reed Knapper on TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a></nav></div><p>For entertainment and information only, not betting advice. 21+. Gambling problem? Call 1-800-GAMBLER. <a href="https://reedknapper.com/">About Reed Knapper</a> <a href="https://reedknapper.com/privacy/">Privacy policy</a><a class="dfp" href="/ratings/?admin">Admin login</a></p></footer>',s,count=1,flags=re.S)
        i=s.index('id="v-mybets"');s=s[:i]+s[i:].replace('<div id="btBody">','<div id="mbtBody">',1) if '<div id="mbtBody">' not in s else s
        if '/*GST*/' not in s: R('function studioOn(){','function studioOn(){/*GST*/try{if(localStorage.getItem("rk_guest"))return false}catch(e){}')
        if '/*ADM*/' not in s:
            R('/*GST*/try{if(localStorage.getItem("rk_guest"))return false}catch(e){}','/*GST*//*ADM*/if(PUB)return !!window.RKADM;')
            R('document.addEventListener("click",e=>{if(!PUB)return;const b=e.target.closest&&e.target.closest("#brandMark,.brand");','document.addEventListener("click",e=>{if(!PUB||!window.RKADM)return;const b=e.target.closest&&e.target.closest("#brandMark,.brand");')
        s=s.replace('<h1>My Team alerts</h1>','<h1>Alerts</h1>').replace('What happened with your team since you last looked.','News and line moves as they come in.')
        if 'id="alBell"' not in s: R('<div class="stamp" id="stamp">','<a id="alBell" href="#alerts" aria-label="Alerts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/></svg><b hidden></b></a><div class="stamp" id="stamp">')
        aj=aj+'\n'+open('/home/claude/gameblocks/ytpop.js').read()
        aj=aj+'\n'+open('/home/claude/gameblocks/stats.js').read()
        assert '/*RKSTAT*/' in s
        if '"simclip")return;function' not in s and '/*SCLIP*/' not in s: R('function queueBuild(ms){if(gsel==="simvid")return;','function queueBuild(ms){/*SCLIP*/if(gsel==="simvid"||gsel==="simclip")return;');R('async function build(quiet){if(gsel==="simvid")return;','async function build(quiet){if(gsel==="simvid"||gsel==="simclip")return;')
        if 'data-v="whatif"' not in s:
            R('  <a href="#predict" data-v="predict">','  <a href="#whatif" data-v="whatif"><svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>What if</a>\n  <a href="#predict" data-v="predict">')
            R('Start here:</p><div class="wl">','Start here:</p><div class="wl"><a href="#whatif">What-if simulator<span>Bench a quarterback, add snow, rerun it</span></a>')
        i=aj.index('/*MBR*/');j=aj.index('/*MBREND*/');aj=aj[:i]+open('/home/claude/gameblocks/wc.js').read()+open('/home/claude/gameblocks/members.js').read()+aj[j:]
        if 'id="v-members"' not in s:
            V=lambda v,h,d,b:'<section class="view" id="v-'+v+'">\n    <h1>'+h+'</h1>\n    <p class="muted">'+d+'</p>\n    <div id="'+b+'"><div class="status">Loading…</div></div>\n  </section>\n\n  '
            s=s.replace('<section class="view" id="v-app">',V('members','Your tools','Four ways to work with the numbers yourself.','mbBody')+V('whatif','What-if simulator','Change the lineup, the weather or the field and rerun the game.','wiBody')+V('mybets','Bet tracker','Your own bets, graded and checked against the closing line.','mbtBody')+V('changes','What changed','Every line move, newest first.','chBody')+V('alerts','Alerts','News and line moves as they come in.','alBody')+'<section class="view" id="v-app">',1)
    if not LF:
        V=lambda v,h,d,b:'<section class="view" id="v-'+v+'">\n    <h1>'+h+'</h1>\n    <p class="muted">'+d+'</p>\n    <div id="'+b+'"><div class="status">Loading…</div></div>\n  </section>\n\n  '
        if 'id="v-missing"' not in s: s=s.replace('<section class="view" id="v-app">',V('missing','Who’s missing','How many points each bowl team loses to opt-outs, the portal and injuries.','msBody')+V('whymove','Why it moved','From full strength to today’s line, one step at a time.','wmBody')+V('bragging','Bragging rights','Bowl season standings by conference.','bgBody')+V('lucky','Lucky or good','Who won more than they earned, and who deserved better.','lkBody')+V('blind','Blind résumé','Two teams, no names. Which one had the better season?','blBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-lastnight"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('lastnight','Last night','Every bowl final, who covered and where the total landed.','lnBody')+V('covers','Cover kings','The best and worst teams against the spread.','cvBody')+V('upsetvault','The upset vault','The biggest upsets of the season by the closing line.','uvBody')+V('glowup','The glow up','Who climbed our power ratings, and who collapsed.','guBody')+V('vsvegas','Me vs Vegas','My model, Vegas and the committee, graded on every bowl.','vvBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-cardiac"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('cardiac','Cardiac kids','Who wins the close ones, and who can’t.','ckBody')+V('chaos','The chaos meter','How many favorites went down each week.','chBody2')+V('common','Common ground','How both teams did against the same opponent.','cgBody')+V('gauntlet','The gauntlet','Who actually played somebody, and how it went.','gtBody')+V('coinflips','Coin flips','The closest games left on our numbers.','cfBody')+V('impact','Hires and transfers','The coaches and transfers who changed the most in 2026.','imBody')+V('ladder','Ladder finder','The best favorites to take at bigger and bigger spreads.','ldBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-swap"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('swap','Schedule swap','Give every team the same schedule and see who holds up.','swBody')+V('dogs','The dog pound','Who won when nobody gave them a chance.','dgBody')+V('homeroad','Home cooking','Teams that change depending on where they play.','hrBody')+V('race','The race','How the top of our power ratings moved, week by week.','raBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-chain"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('chain','The chain','Any team is better than any other team, and we can prove it.','cnBody')+V('wars','Conference wars','Who really won when conferences played each other.','waBody')+V('perfect','Perfect day','The best single games anyone played all season.','pdBody')+V('jekyll','Jekyll and Hyde','The most and least predictable teams.','jkBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-belt"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('belt','The belt','If the national title worked like a boxing belt.','beBody')+V('flipit','Flip it','What if every close game went the other way?','fiBody')+V('scorigami','Scorigami','Final scores nobody had seen in years.','scBody')+V('runback','Run it back','The losses that would flip in a rematch.','rbBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-twins"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('twins','Season twins','Every team has a twin from the past. Here is how that season ended.','twBody')+V('watchlist','The watch list','The next bowls, ranked by how watchable they are.','wlBody')+V('bowlstars','Bowl stars','The best single games of bowl season.','bsBody')+V('drought','Drought watch','Who has waited longest for a bowl win.','dwBody')+'<section class="view" id="v-app">',1)
    if not LF and 'id="v-halfteam"' not in s:
        s=s.replace('<section class="view" id="v-app">',V('halfteam','Half a team','The biggest gaps between offense and defense.','htBody')+'<section class="view" id="v-app">',1)
    s=s.replace('My model, Vegas and the committee, graded on every bowl.','Who picks more bowl winners, my model or Vegas?')
    css=css+(open('/home/claude/gameblocks/feat.css').read()+open('/home/claude/gameblocks/members.css').read()+open('/home/claude/gameblocks/ytpop.css').read()+'@media(max-width:899px){body{--ypb:64px}}' if not LF else '')+open('/home/claude/gameblocks/app.css').read()+open('/home/claude/gameblocks/fx.css').read().replace('/*SITE*/','')+open('/home/claude/gameblocks/mh.css').read()+(open('/home/claude/gameblocks/cfp.css').read() if p.endswith('reed.html') else '')+open('/home/claude/gameblocks/lb.css').read()+(open('/home/claude/gameblocks/field.css').read() if p.endswith('reed.html') else '')
    BRN='RKR' if p.endswith('reed.html') else 'LFTG'
    aj=open('/home/claude/gameblocks/fx.js').read()+open('/home/claude/gameblocks/clip.js').read()+(open('/home/claude/gameblocks/cfp.js').read()+open('/home/claude/gameblocks/cfpsig.js').read() if p.endswith('reed.html') else '')+open('/home/claude/gameblocks/mh.js').read().replace('RKR',BRN)+open('/home/claude/gameblocks/lb.js').read()+aj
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
    if '/*G5*/' not in s:
        R('function allGames0(){','/*G5*//*G5END*/\nfunction allGames0(){')
        R('espnFinal:true}):g})}}catch(e){}return G}','espnFinal:true}):g})}}catch(e){}return G.map(upsFill)}')
        R('async function gPickem(c){const d=pkDoc();','async function gPickem(c){const d=pkCard();')
        R('if(mode==="standings"){const st=pkStandings();','if(mode==="standings"){const st=pkStand2();')
        R('throw new Error("Add players and picks first.")','throw new Error("Standings fill in once a game you picked is final.")')
        s,k=re.subn(r'throw new Error\("Add games to this week\'s [^"]*"\)','throw new Error("No open games with lines right now.")',s);assert k==1
        s,k=re.subn(r'From Bets → [^.<]*\. The card shows up to 12 games and 5 players beside the model\.',"Your picks from the pick'em page, beside the model. With fewer than 10 picks, the biggest open games fill the rest.",s);assert k==1
        R('async function gTriple(c){if(!PP&&!PPL)await loadProps();const B=liveBets();','let TRL=[];async function gTriple(c){if(!PP)await loadProps();for(let i=0;i<40&&!PP;i++)await new Promise(r=>setTimeout(r,150));const post=isPostWk();const B=liveBets(post);')
        R('let prop=null;if(PP){for(const x of ppPlayers()){const gm=PP.g[x.gi];if(side&&','let prop=null,prop2=null;const findProp=skip=>{let prop=null;if(PP){for(const x of ppPlayers()){const gm=PP.g[x.gi];if(skip&&String(gm[0])===skip)continue;if(side&&')
        R('if(!prop||e.edge>prop.e.edge)prop={x,mk,b,e,odds}}}}','if(!prop||e.edge>prop.e.edge)prop={x,mk,b,e,odds}}}}return prop};prop=findProp();if(prop&&post&&!(side&&tot))prop2=findProp(String(PP.g[prop.x.gi][0]));')
        R('legs.push({tag:"SIDE",','legs.push({tag:side.g.tier==="Lean"?"SIDE · LEAN":"SIDE",')
        R('legs.push({tag:"TOTAL",','legs.push({tag:tot.g.tot.tier==="Lean"?"TOTAL · LEAN":"TOTAL",')
        R('  if(prop){legs.push({tag:"PROP"','  for(const prop_ of [prop,prop2])if(prop_){const prop=prop_;legs.push({tag:"PROP"')
        s,k=re.subn(r'"One side · one total · one prop"\)(?=;const LY)','(()=>{TRL=legs.map(l=>l.txt);const n=legs.filter(l=>l.tag==="PROP").length;return [side?"One side":"",tot?"One total":"",n?(n>1?"Two props":"One prop"):""].filter(Boolean).map((t,i)=>i?t.toLowerCase():t).join(" · ")})())',s);assert k==1
        R("and the strongest prop from a third game. Hit chance multiplies each leg's backtested rate.","and the strongest prop from a third game. In bowl season there are no official picks, so the side and total come from the leans, and a second prop fills in when there is no total. Hit chance multiplies each leg's rate.")
        R('case "triple":{for(const b of B().slice(0,2))','case "triple":{if(TRL.length){out.lines.push(...TRL);break}for(const b of B().slice(0,2))')
    i=s.index('/*G5*/');j=s.index('/*G5END*/');s=s[:i]+'/*G5*/\n'+open('/home/claude/gameblocks/g5.js').read()+s[j:]
    if '/*SLK*/' not in s:
        for f in ['bg(c,W,H,fallback)','teamFill(c,n,x,y,w,h)','kicker(c,txt,x,y,align,size)','chrome(c,W,H)']:
            n=f.split('(')[0];R('function '+f+'{','function '+n+'0'+f[len(n):]+'{')
        R('function rr(c,x,y,w,h,r){','/*SLK*//*SLKEND*/\nfunction rr(c,x,y,w,h,r){')
        R('c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}','c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(c.__sl)c.__rr=[x,y,w,h,r]}')
        R('fontHook(c);instr(c);CURB="body"','fontHook(c);instr(c);slHook(c);CURB="body"')
        R('fontHook(c);c.letterSpacing="0px";CURB="body";','fontHook(c);slHook(c);c.letterSpacing="0px";CURB="body";')
        R('set(v){d.set.call(this,mapFont(String(v)))}','set(v){let f=mapFont(String(v));if(this.__sl&&f===String(v))f=slFont(f);d.set.call(this,f)}')
        R('const st=GS.titleStyle;if(st==="bubble")','const st=GS.titleStyle;if(st==="sleek"&&SLK(c)){if(maxW==null)maxW=room(c,x,y-size*.8,y+size*.1,align);return titleSleek(c,txt,x,y,size,maxW,align)}if(st==="bubble"||st==="sleek")')
        R('family=Barlow+Condensed:wght@600;800','family=Barlow+Condensed:wght@600;700;800')
        R('async function loadPicked(){await gfxFonts();const L=[];','async function loadPicked(){await gfxFonts();const L=GS.look==="classic"?[]:["600 30px \'Barlow Condensed\'","700 60px \'Barlow Condensed\'","800 80px \'Barlow Condensed\'"];')
        s=s.replace('titleStyle:"bubble",pattern:"lights"','look:"sleek",titleStyle:"sleek",pattern:"sleek"')
        s=re.sub(r'if\(sv\.brandV!==(\d)\)\{',lambda m:'if(sv.brandV!==%d){'%(int(m[1])+1),s);s=re.sub(r'sv\.brandV=(\d)\}',lambda m:'sv.brandV=%d}'%(int(m[1])+1),s);s=re.sub(r'\}catch\(e\)\{\}GS\.brandV=(\d);',lambda m:'}catch(e){}GS.brandV=%d;'%(int(m[1])+1),s)
        s,k=re.subn(r'sel\("gs-titleStyle",\[\["bubble"','sel("gs-titleStyle",[["sleek","Sleek (slim, slanted)"],["bubble"',s);assert k==1
        s,k=re.subn(r'sel\("gs-pattern",\[\["lights"','sel("gs-pattern",[["sleek","Sleek glow"],["lights"',s);assert k==1
        R('$("gfxStyle").innerHTML=`<div class="g2">','$("gfxStyle").innerHTML=`<div class="g2"><div><label for="gs-look">Graphic look</label>${sel("gs-look",[["sleek","Sleek (new)"],["classic","Classic (bold blocks)"]],GS.look||"sleek")}</div>')
        R('if(k==="logoStyle")GS.logo3d=v!=="flat";','if(k==="look"){GS.titleStyle=v==="classic"?"bubble":"sleek";GS.pattern=v==="classic"?"lights":"sleek"}if(k==="logoStyle")GS.logo3d=v!=="flat";')
        R('if(k==="theme"){renderStyle()}','if(k==="theme"||k==="look"){renderStyle()}')
        # rank tiles
        a=s.index('async function tileWide(');b=s.index('function tbdTile(');s=s[:a]+s[a:b].replace('teamFill(','tileFill(')+s[b:]
        a=s.index('async function tile(c,n');b=s.index('function moveOf0(');t=s[a:b].replace('teamFill(','tileFill(');assert t.count('c.clip();{const sh=')==1
        t=t.replace('c.clip();{const sh=','c.clip();if(!SLK(c)){const sh=').replace('c.fillStyle=CFPSKIN?"#050505":"#2b2d33";c.fillRect(x,y+lh,w,h-lh)','c.fillStyle=CFPSKIN?"#050505":SLK(c)?"rgba(4,7,12,.55)":"#2b2d33";c.fillRect(x,y+lh,w,h-lh)')
        q='c.fillStyle="#fff";c.shadowColor="rgba(0,0,0,.25)";c.shadowBlur=8;c.fill();c.restore();c.fillStyle="#111";';assert t.count(q)==1
        t=t.replace(q,'if(SLK(c)){c.restore();c.fillStyle="#fff"}else{c.fillStyle="#fff";c.shadowColor="rgba(0,0,0,.25)";c.shadowBlur=8;c.fill();c.restore();c.fillStyle="#111"}');s=s[:a]+t+s[b:]
        # badge ring
        R('rr(c,x-r,y-r,2*r,2*r,R);c.lineWidth=Math.max(4,r*.07);c.strokeStyle=','const sk=SLK(c),q=sk?r*.07:0;rr(c,x-r-q,y-r-q,2*(r+q),2*(r+q),R+(R>=r?q:0));c.lineWidth=sk?Math.max(2,r*.03):Math.max(4,r*.07);c.strokeStyle=sk&&GS.badgeRing!=="gold"?GS.accent:')
        R('async function brandBadge(c,x,y,r){if(!GS.badge)return;[x,y,r]=bPos(x,y,r);','async function brandBadge(c,x,y,r){if(!GS.badge)return;[x,y,r]=bPos(x,y,r);if(SLK(c))r*=.88;')
        # matchup: portrait / square / story
        R('  const cw=(W-140-40)/2;\n  for(const [i,n,s] of [[0,g.a,g.as||[]],[1,g.h,g.hs||[]]]){const x=70+i*(cw+40);','  const cw=(W-140-40)/2;const sk=SLK(c);if(sk){await slDuo(c,g,64,top,W-128,ch,best);if(rows.length)slRows(c,rows,64,top+ch+gapB*.6,W-128,bh+gapB*.2,best)}\n  if(!sk)for(const [i,n,s] of [[0,g.a,g.as||[]],[1,g.h,g.hs||[]]]){const x=70+i*(cw+40);')
        R('  c.save();c.beginPath();c.arc(W/2,top+ch*.42,62,0,7);','  if(!sk){c.save();c.beginPath();c.arc(W/2,top+ch*.42,62,0,7);')
        R('W/2,top+ch*.42+19);\n  if(rows.length){','W/2,top+ch*.42+19)}\n  if(rows.length&&!sk){')
        # matchup: 16:9
        R('  for(const [i,n,st] of [[0,g.a,g.as||[]],[1,g.h,g.hs||[]]]){const x=70+i*(cw+gap);','  const sk=SLK(c);if(sk)await slDuo(c,g,64,top,W-128,chh,best);else for(const [i,n,st] of [[0,g.a,g.as||[]],[1,g.h,g.hs||[]]]){const x=70+i*(cw+gap);')
        R('  c.save();c.beginPath();c.arc(W/2,top+chh/2,68,0,7);','  if(!sk){c.save();c.beginPath();c.arc(W/2,top+chh/2,68,0,7);')
        R('W/2,top+chh/2+20);c.textAlign="left";','W/2,top+chh/2+20);c.textAlign="left"}')
        R('  const by=top+chh+34,bh=H-by-130;c.save();rr(c,70,by,W-140,bh,30);','  if(sk){for(const e of extra){L.push({t:e.t,s:40,conf:e.col==="#7ff0bf"?3:0,dim:!/^CONF/.test(e.t)})}const n=L.length,half=Math.ceil(n/2),y1=top+chh+20,h1=H-y1-116;if(n>3){slRows(c,L.slice(0,half),64,y1,(W-128)/2-40,h1,best);slRows(c,L.slice(half),W/2+40,y1,(W-128)/2-40,h1,best)}else if(n)slRows(c,L,W*.2,y1,W*.6,h1,best);chrome(c,W,H);return{W,H}}\n  const by=top+chh+34,bh=H-by-130;c.save();rr(c,70,by,W-140,bh,30);')
        # matchup backgrounds: two-sided glow
        R('  if(!cols&&!best){let gr=','  if(!cols&&!best&&SLK(c)&&GS.pattern==="sleek")slBg(c,W,H,[th.c1,ta.c1],true);else if(!cols&&!best){let gr=')
        R('  if(!themeCols()){let gr=c.createLinearGradient(0,0,W/2,H);','  if(!themeCols()&&SLK(c)&&GS.pattern==="sleek")slBg(c,W,H,[th.c1,ta.c1],true);else if(!themeCols()){let gr=c.createLinearGradient(0,0,W/2,H);')
    i=s.index('/*SLK*/');j=s.index('/*SLKEND*/');s=s[:i]+'/*SLK*/\n'+open('/home/claude/gameblocks/sleek.js').read()+s[j:]
    if '/*MH*/' not in s:
        a=s.index('<div class="muhead" style="background:linear-gradient(90deg,${shade(ta.c1,-.3)} 0,${ta.c1}22 50%,${th.c1}22',s.index('function openMatchup0('));b=s.index('<div class="mubody">',a);assert b-a<1500
        s=s[:a]+'${/*MH*/MUH.head(g)}\n   '+s[b:]
        R('$("bxBody").innerHTML=bxHead(g,null)+`<div class="status">Loading box score…</div>`;if(!d.open)','const pv=MUH.isPre(g);$("bxBody").innerHTML=pv?"":bxHead(g,null)+`<div class="status">Loading box score…</div>`;if(pv)MUH.preview(g,$("bxBody"));if(!d.open)')
        R('if(BXID!==id)return;$("bxBody").innerHTML=bxHead(g,j)+bxBody(g,j);','if(BXID!==id)return;if($("bxBody").querySelector(".mpTs")&&MUH.isPre(g)){if(j)MUH.extra(g,j);return}$("bxBody").innerHTML=bxHead(g,j)+bxBody(g,j);')
        R('function queueBuild(ms){','function queueBuild(ms){if(gsel==="simvid")return;')
        R('async function build(quiet){','async function build(quiet){if(gsel==="simvid")return;')
        R('$("gfxPrev").scrollIntoView({behavior:"smooth",block:"start"}),50)}','{const t=document.querySelector("nav.tabs"),k=document.querySelector(".lvtick");let b=0;for(const e of [t,k])if(e){const r=e.getBoundingClientRect();if(getComputedStyle(e).position==="sticky"||getComputedStyle(e).position==="fixed"||r.bottom<260&&scrollY>60&&r.bottom>0)if(r.top<200)b=Math.max(b,r.bottom)}document.documentElement.style.setProperty("--gfxTop",Math.round(Math.min(220,b||0)+14)+"px");$("gfxPrev").scrollIntoView({behavior:"smooth",block:"start"})},50)}\n$("gfxImg").addEventListener("click",()=>{if(!LYON)$("gfxPrev").classList.toggle("full")});addEventListener("resize",()=>{try{drawLy()}catch(e){}});')
        R('gopt.game=B[0]?B[0].g.id:(G[0]&&G[0].id)||"";','gopt.game=B[0]?B[0].g.id:(G.find(isLive)||G[0]||{}).id||"";')
        R('if(gsel==="bestbet"){const B=liveBets();','if(gsel==="bestbet"){let B=liveBets();if(!B.length&&isPostWk())B=liveBets(true).sort((a,b)=>(b.kind==="spread"?+b.g.edge:+b.g.tot.edge)-(a.kind==="spread"?+a.g.edge:+a.g.tot.edge));')
        s=s.replace('t:`BEST BET: ${g.tot.side','t:`${g.tot.tier==="Best Bet"?"BEST BET":g.tot.tier==="Lean"?"LEAN":"MODEL SIDE"}: ${g.tot.side').replace('t:`BEST BET: ${T(g.pick)','t:`${g.tier==="Best Bet"?"BEST BET":g.tier==="Lean"?"LEAN":"MODEL SIDE"}: ${T(g.pick)')
        # final score goes in the ledger on the new look
        R('  if(g.final){c.font="40px Anton";','  if(g.final&&!sk){c.font="40px Anton";');R('  if(g.final){c.font="44px Anton";','  if(g.final&&!sk){c.font="44px Anton";')
        fr='.push({t:`FINAL: ${T(g.a).abbr} ${g.final.ap} – ${T(g.h).abbr} ${g.final.hp}`,s:62});'
        R('  if(gopt.rowMkt)rows.push(','  if(g.final&&SLK(c))rows'+fr+'\n  if(gopt.rowMkt)rows.push(');R('  if(gopt.rowMkt!==false)L.push(','  if(g.final&&SLK(c))L'+fr+'\n  if(gopt.rowMkt!==false)L.push(')
        s=s.replace('RKR REED VS VEGAS: CHANCE','RKR VS VEGAS: CHANCE')
        a=s.index('async function confTile(');b=s.index('\n}',a) if False else a+6000;t=s[a:b].replace('c.fillStyle=teamFill(c,n,x,y,w,h);','c.fillStyle=tileFill(c,n,x,y,w,h);',1).replace('c.fillStyle="rgba(10,12,18,.82)";c.fillRect(x,y+lh','c.fillStyle=SLK(c)?"rgba(4,7,12,.5)":"rgba(10,12,18,.82)";c.fillRect(x,y+lh',1)
        m=re.search(r'c\.fillStyle="#fff";(c\.shadow[^;]*;)*c\.fill\(\);c\.restore\(\);c\.fillStyle="#111";',t);assert m,'confpill'
        t=t[:m.start()]+'if(SLK(c)){c.restore();c.fillStyle="#fff"}else{'+m.group(0)+'}'+t[m.end():];s=s[:a]+t+s[b:]
    if '/*SLK3*/' not in s:
        assert s.count('const yr=new Date(g.k||Date.now()).getFullYear();')==2
        s=s.replace('const yr=new Date(g.k||Date.now()).getFullYear();','const yr=(d=>d.getMonth()<6?d.getFullYear()-1:d.getFullYear())(new Date(g.k||Date.now()));')
        R('kick2(`WEEK ${H.wk||""} · ODDS + PRODUCTION','kick2(`${wkN(H.wk||"").toUpperCase()} · ODDS + PRODUCTION')
        R('cw=(W-128-30)/2,ch=WD?300:Math.min(420,H*.33);for(const [k,t] of [[0,g.a],[1,g.h]]){','cw=(W-128-30)/2,ch=WD?300:Math.min(420,H*.33);/*SLK3*/const sk=SLK(c);if(sk)await slDuo(c,g,64,top,W-128,ch,true);else for(const [k,t] of [[0,g.a],[1,g.h]]){')
        R('  c.save();c.beginPath();c.arc(W/2,top+ch*.42,WD?54:60,0,7);','  if(!sk){c.save();c.beginPath();c.arc(W/2,top+ch*.42,WD?54:60,0,7);')
        R('c.fillText(g.n?"VS":"@",W/2,top+ch*.42+17);','c.fillText(g.n?"VS":"@",W/2,top+ch*.42+17)}')
    if '/*AV*/' not in s:
        R('    if(r.s&&r.s.out&&r.b&&!r.b.out)r.b.up=true}','    /*AV*/if(r.k==="QB"&&r.s&&r.s.out&&(!r.b||r.b.out||(r.b.pos&&r.b.pos!=="QB"))){const q=typeof avQB==="function"&&avQB(t);if(q)r.b={n:q.n[0],num:"",pos:"QB",line:q.note,lw:true}}\n    if(r.s&&r.s.out&&r.b&&!r.b.out)r.b.up=true}')
        R('g.ups&&g.ups.tier)nar.push(','g&&typeof avLines==="function")for(const t of [g.a,g.h])for(const x of avLines(t))nar.push(`${t}: ${x.b}. ${x.d}${/[.]$/.test(x.d)?"":"."} (${x.s})`);if(g.ups&&g.ups.tier)nar.push(')
    if '/*PS8*/' not in s:
        # Bowls and CFP (Dec 22 backtest, 2021-25, 214 games): our disagreement with the current line has pointed the wrong way (slope -0.52 +/- 0.20), so projections use 80% current line + 20% index. Only games kicking off after the change.
        R('function projH(g){if(!g)return 0;','/*PS8*/function isPS(g){return !!g&&!!(g.ps||g.bowl)&&g.mkt!=null&&g.model!=null&&Date.parse(g.k)>=Date.parse("2026-12-22T21:00:00Z")}\nfunction projH(g){if(!g)return 0;if(isPS(g))return 0.8*+g.mkt+0.2*+g.model;')
        R('function wpSig(g){','function wpSig(g){if(isPS(g))return 15;')
        R('function mxWP(g){','function mxWP(g){if(isPS(g))return nPhi(projH(g)/wpSig(g));')
        R('return null;const d=(+g.model-+g.mkt)/2;','return null;const d=(+g.model-+g.mkt)*(isPS(g)?.2:.5);')
        R('const P=0.5*ln+0.5*(+g.model);const dm=dogHome?-P:P;','const P=isPS(g)?projH(g):0.5*ln+0.5*(+g.model);const dm=dogHome?-P:P;')
        R('const P=hasM&&hasI?0.5*(+g.mkt)+0.5*(+g.model):ln;','const P=isPS(g)?projH(g):hasM&&hasI?0.5*(+g.mkt)+0.5*(+g.model):ln;')
        R('function scnPA(g){','function scnPA(g){if(isPS(g))return mxWP(g);')
        R('function bwWin(g){','function bwWin(g){if(isPS(g)){const h=projH(g),f=h<=0?g.h:g.a;return{fav:f,dog:f===g.h?g.a:g.h,by:Math.abs(h),p:projWP(g)}}')
        R('if(g&&g.model!=null){const hm=-g.model;m=','if(g&&g.model!=null){const hm=isPS(g)?-projH(g)*BR_SIG/15:-g.model;m=')
        R('wp=Math.round(100*nPhi(ml/wpSig(g)));const mk=','wp=Math.round(100*nPhi(ml/wpSig(g)));const mk=') if False else None
        R('wp=Math.round(100*nPhi(me/wpSig(g))),o=','wp=Math.round(100*(isPS(g)?(g.a===t?mxWP(g):1-mxWP(g)):nPhi(me/wpSig(g)))),o=')
    s=s.replace('<span class="r">index ${u.idx','<span class="r">us ${u.idx')
    if '/*TX*/' not in s:
        R('let PRH=null;dfetch("data/prhist.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>{PRH=d;try{renderG6()}catch(e){}}).catch(()=>{});','/*TX*/let PRH=null;/* the weekly rank line comes from the published rating trend */')
        R('<div class="s">Edge 4–5, not bets</div>','<div class="s">Smaller edges, not bets</div>')
        if p.endswith('reed.html'):
            R('<span><b>RKR line</b>${esc(ddLine(g,x.P))}</span>','<span><b>Blended line</b>${esc(ddLine(g,x.P))}</span>')
            R('Cover chance uses the RKR line (50% market + 50% RKR, the blend that predicted margins best in testing; σ 15.5).','Cover chance uses a blend of the market and the RKR line: half and half in the regular season, 80% market in bowls and the CFP. Those mixes predicted margins best in testing.')
            R("chance to win outright on the RKR line (50% market + 50% RKR, σ 15.5; 13 from Week 12 on, when favorites have proven safer).","chance to win outright, from a blend of the market and the RKR line (half and half in the regular season, 80% market in bowls and the CFP).")
        else:
            R('Cover chance uses the LFTG line (50% market + 50% index, the blend that predicted margins best in testing; σ 15.5).','Cover chance uses the LFTG line, a blend of the market and the index: half and half in the regular season, 80% market in bowls and the CFP. Those mixes predicted margins best in testing.')
            R("chance to win outright on the LFTG line (50% market + 50% index, σ 15.5; 13 from Week 12 on, when favorites have proven safer).","chance to win outright on the LFTG line, a blend of the market and the index (half and half in the regular season, 80% market in bowls and the CFP).")
        R('<span><b>Index</b>${u.idx.toFixed(0)}%</span>','<span><b>${isPS(g)?"Our chance":"Index"}</b>${u.idx.toFixed(0)}%</span>')
        R('(m.method||[]).map(x=>`<details','(m.method||[]).concat([{h:"Win chances in bowls and the playoff",p:"In bowls and the CFP, win chances and projected scores use 80% of the current betting line and 20% of our own line. In the regular season it is half and half, using the opening line. We checked 214 bowl and playoff games from 2021 to 2025: opt-outs, transfers and coaching moves show up in the betting line faster than in season-long ratings, and the 80/20 mix was closer to the final margin in all five seasons. Our own line is still shown on every game."}]).map(x=>`<details')
    if '/*NL*/' not in s:
        # Reed, Dec 22: no leans in bowls and the CFP
        R('return G.map(upsFill)}\nfunction games(){return curWeekGames()}','return G.map(upsFill).map(psNoLean)}\nfunction games(){return curWeekGames()}\n/*NL*/function psNoLean(g){if(!(g.ps||g.bowl)||g.done||!(Date.parse(g.k)>=Date.parse("2026-12-22T18:00:00Z")))return g;const p=x=>x==="Lean"||x==="Best Bet",t=g.tot;if(!p(g.tier)&&!(t&&p(t.tier)))return g;return Object.assign({},g,p(g.tier)?{tier:"Pass",note:String(g.note||"").replace(/Was a best bet; moved to Lean because .*?flipped a power-conference favorite to underdog\\. ?/,"").replace(/ ?Bowl\\/CFP game: no official best bets.*?Shown as a lean\\./,"").trim()}:{},t&&p(t.tier)?{tot:Object.assign({},t,{tier:"Pass",note:""})}:{})}')
        R('function renderBets(){const G=games().filter(isLive);const m=S.meta||{};','function renderBets(){const G=games().filter(isLive);const m=S.meta||{};document.body.classList.toggle("psn",+m.week>=POSTW);')
        import re as _re
        n=len(_re.findall(r'<h2>[^<]*Leans</h2>\n    <div class="cards" id="leanCards">',s));assert n==1,n
        s=_re.sub(r'<h2>([^<]*Leans)</h2>\n    <div class="cards" id="leanCards">',r'<h2 id="leanH">\1</h2>\n    <div class="cards" id="leanCards">',s)
        R('<h2>Team totals <span','<h2 id="ttH">Team totals <span')
        n=len(_re.findall(r'<div class="tile"><div class="k">[^<]*Leans</div><div class="v">\$\{lean\.length\}',s));assert n==1,n
        s=_re.sub(r'<div class="tile">(<div class="k">[^<]*Leans</div><div class="v">\$\{lean\.length\})',r'<div class="tile" id="leanTile">\1',s)
        R(', and edges show as leans. See the','. See the')
        R('(bowls went 24-26 in testing, and teams change a lot with opt-outs and coaching moves)','(our edges have not held up in bowls, where teams change a lot with opt-outs and coaching moves)')
        R('const still=oline!=null&&line>=oline-.01;const tier=side==="Under"','const still=oline!=null&&line>=oline-.01;const tier=isPS(g)?null:side==="Under"')
        R('In bowl season there are no official picks, so the side and total come from the leans, and a second prop fills in when there is no total.','In bowl season there are no picks or leans, so this one comes back next season.')
    s=s.replace('function psNoLean(g){if(!isPS(g)||g.done)return g;','function psNoLean(g){if(!(g.ps||g.bowl)||g.done||!(Date.parse(g.k)>=Date.parse("2026-12-22T18:00:00Z")))return g;')
    if '/*NL2*/' not in s:
        R('.reverse().filter(e=>ID[e[1]]).slice(0,30);','.reverse().filter(e=>ID[e[1]]&&!/*NL2*/(ID[e[1]].ps||ID[e[1]].bowl)).slice(0,30);')
        s,n=re.subn(r'<div class="tile">(<div class="k">(?:Reed’s )?Leans</div><div class="v">\$\{ln\.length\})',r'<div class="tile leanTile">\1',s);assert n==1,n
        s,n=re.subn(r'(aria-pressed="(?:true|false)">)(Reed’s Picks|Best bets)( &amp; leans| \+ leans)</button>',r'\1\2<span class="lnw">\3</span></button>',s);assert n==2,n
        s,n=re.subn(r'· \$\{L\.filter\(l=>l\.tier==="Lean"\)\.length\} leans ','${isPostWk()?"":`· ${L.filter(l=>l.tier==="Lean").length} leans `}',s);assert n==1,n
    if 'id="lvCalcBox"' not in s:
        s,n=re.subn(r'<p class="muted small">(Type in the score, clock and your book\'s live line\..*?)</p>\s*<h2 style="margin-top:6px">Live board</h2>',lambda m:'<p class="muted">Every game in progress: the live line, our fair number and whether the gap is worth a bet.</p>\n    <details class="lbHow"><summary>How the calls work</summary><p class="muted small">A Jump in needs a 60% chance and 4 or more points of value. A Watch is 55% or better. Everything else is a Pass, and most live lines are. The mark on each bar is the 60% line.</p><p class="muted small">'+m.group(1).split('. ',1)[1]+'</p></details>',s,flags=re.S);assert n==1,n
        R('    <h2>Calculator</h2>\n','    <details id="lvCalcBox"><summary>Live calculator <span>Try your own score, clock or line</span></summary><div class="lbCb">\n')
        R('    <div id="lvPlan"></div>\n','    <div id="lvPlan"></div>\n    </div></details>\n')
        R('setTimeout(()=>{try{renderLive();$("lvCalc").scrollIntoView({behavior:"smooth",block:"start"})}catch(x){}},150)','setTimeout(()=>{try{renderLive();const c_=document.querySelector(`.lbD[data-lvdd="${LV.gid}"]`);(c_?c_.closest(".lbC"):$("lvBoard")).scrollIntoView({behavior:"smooth",block:"center"})}catch(x){}},250)')
        R('async function lvWrite(){if(!DB)','async function lvWrite(){if(PUB){lvMsg("Saved on this device.");LVT=null;return}if(!DB)')
        R("Clock is estimated; fix it if it's off.`}",'${F.rt||F.cs==="espn"?"":"Clock is estimated; fix it if it\'s off."}`}')
    if '/*PREK*/' not in s:
        # stay on the full preview until the game really starts
        R('if(BXID!==id)return;if($("bxBody").querySelector(".mpTs")&&MUH.isPre(g)){if(j)MUH.extra(g,j);return}','/*PREK*/if(BXID!==id)return;const jp=j&&j.header&&j.header.competitions&&j.header.competitions[0].status.type.state;if($("bxBody").querySelector(".mpTs")&&MUH.isPre(g)&&(!jp||jp==="pre")){if(j)MUH.extra(g,j);if(Date.parse(g.k)-Date.now()<6e5)BXT=setTimeout(()=>bxLoad(id),30e3);return}')
    if '/*BXRACE*/' not in s:
        R('d.addEventListener("close",()=>{BXID=null;clearTimeout(BXT)})}return d}','d.addEventListener("close",()=>{if(d.open)return;/*BXRACE*/BXID=null;clearTimeout(BXT)})}return d}')
    if '/*STMP*/' not in s:
        s,n=re.subn(r'\$\("stamp"\)\.textContent=m\.updated\?\("Updated "\+new Date\(m\.updated\)\.toLocaleString\(undefined,\{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"\}\)\):"";','stampSet(m.updated);',s);assert n==1,n
        R('function pubFresh(){const st=$("stamp");if(!st||!PUBU)return;','/*STMP*/function stampSet(u){const st=$("stamp");if(!st)return;const f=t=>{const d=new Date(t),same=d.toDateString()===new Date().toDateString();return d.toLocaleString(undefined,same?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})};u=u||(S.meta&&S.meta.updated);if(!u){st.textContent="";return}const lv=typeof PUB!=="undefined"&&PUB&&PUBU&&Date.parse(PUBU)-Date.parse(u)>10*6e4;const h=lv?`<span>Live data ${f(PUBU)}</span><span>Model ${f(u)}</span>`:`<span>Updated ${f(u)}</span>`;if(st._h!==h){st._h=h;st.innerHTML=h}}\nfunction pubFresh(){const st=$("stamp");if(!st||!PUBU)return;stampSet();')
    if '/*TTOFF*/' not in s:
        # Reed, Dec 22: no calls on live totals
        R('if(out.tt)out.tt.ver=verdict(out.tt,LV2.ttE,LV2.ttP,LV2.noOver&&out.tt.side==="o");','if(out.tt)out.tt.ver=/*TTOFF*/{v:"No call",why:"We don\'t make calls on live totals. The fair number is here to compare with your book."};')
        s,n=re.subn(r'thresholds: 60% and 4 pts on sides and unders; overs are watch-only\.','thresholds: 60% and 4 points on spreads. Totals calls stopped on Dec 22; earlier ones stay in the record.',s);assert n==1,n
        s,n=re.subn(r'A Jump in needs a 60% chance and 4 or more points of value\.','Calls are for spreads only. A Jump in needs a 60% chance and 4 or more points of value.',s);assert n==1,n
        s,n=re.subn(r'; totals have a long upper tail, so overs are watch-only\)',')',s);assert n==1,n
        s,n=re.subn(r'leave value on the under\.":"; a slow start doesn\'t make the over a bet by itself: overs are watch-only\."',r'often come back down.":"; a slow start doesn\'t make the over a bet by itself."',s);assert n==1,n
        R('ESPNBOX[gid]={u:Date.now(),tm,pl}}','ESPNBOX[gid]={u:Date.now(),tm,pl,dr:window.LBD?LBD.parse(j,g,R):null}}')
    if '/*VCL*/' not in s:
        R('S.games=docs.map(d=>dat(d)||d).filter(x=>x&&x.a);','/*VCL*/S.games=docs.map(d=>dat(d)||d).filter(x=>x&&x.a).map(g=>{const v=VCL[g.id];return v==null||!g.done||g.mkt===v?g:Object.assign({},g,{mkt:v,mv:g.open==null?g.mv:Math.round((v-g.open)*10)/10})});')
        R('let AGC=null;function allGames(){','/* true closing lines (DraftKings, via ESPN) for Dec 23-24 bowls whose saved line was hours old: the Mac mini was offline */const VCL={401874412:6.5,401874413:-9.5,401915245:-1.5,401874414:1.5,401874415:1.5,401874416:-7};let AGC=null;function allGames(){')
    s=s.replace('window.FEAT&&FEAT.pages[gsel]||gsel==="cashed"','window.FEAT&&FEAT.gfx[gsel]')
    if not LF and '/*LIVEBET*/if(gsel' in s: R('/*LIVEBET*/if(gsel','/*LIVEBET*/if(window.FEAT&&FEAT.gfx[gsel])return gFeat(gsel,c);if(gsel')
    if not LF and '/*LIVEBET*/' not in s:
        R('if(gsel==="slate")return gSlate(c);','/*LIVEBET*/if(window.FEAT&&FEAT.gfx[gsel])return gFeat(gsel,c);if(gsel==="livebet")return gLiveBet(c);if(gsel==="slate")return gSlate(c);')
    i=s.index('<script>/*APPJS*/');j=s.index('</script>',i);s=s[:i]+'<script>/*APPJS*/\n'+aj+s[j:]
    i=s.index('/*GBCSS*/');j=s.index('/*GBCSSEND*/');s=s[:i]+'/*GBCSS*/\n'+css+s[j:]
    i=s.index('<script>/*GBJS*/');j=s.index('</script>',i);s=s[:i]+'<script>/*GBJS*/\n'+js+s[j:]
    sv=open('/home/claude/simvid/simvid.js').read()+('' if LF else open('/home/claude/gameblocks/clipx.js').read()+open('/home/claude/gameblocks/jump.js').read()+open('/home/claude/gameblocks/feat.js').read());i=s.index('<script>/* ===== Sim video (Dec 19');j=s.index('</script>',i);s=s[:i]+'<script>'+sv+s[j:]
    open(p,'w').write(s)
    for m in re.findall(r'<script>(.*?)</script>',s,re.S):
        open('/tmp/c.js','w').write(m)
        r=subprocess.run(['node','--check','/tmp/c.js'],capture_output=True,text=True)
        if r.returncode: print('FAIL',p,r.stderr[:300])
print('patched')
