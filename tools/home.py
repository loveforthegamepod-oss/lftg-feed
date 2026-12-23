import re
D='/home/claude/gameblocks/';P='/home/claude/reedknapper/index.html';s=open(P).read()
def R(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a));s=s.replace(a,b)
if '/*HFX*/' not in s:
    R('</style>','/*HFX*/\n/*HFXEND*/\n</style>')
    R('<main id="top" class="wrap">','<div style="position:relative;z-index:0"><div class="stage" aria-hidden="true"><div class="lt"></div><div class="lt"></div><div class="fl"><i></i></div></div>\n<main id="top" class="wrap">');R('</main>','</main></div>')
    R('<h1>Reed<br><span>Knapper</span></h1>','<h1><div class="ln"><div>Reed</div></div><div class="ln"><span>Knapper</span></div></h1>')
    R('<img class="logo" src="rk-logo.png?v=1" alt="Reed Knapper">','<div class="photo"><svg viewBox="0 0 200 200" aria-hidden="true"><g><circle cx="100" cy="100" r="97" fill="none" stroke="#79c0ff" stroke-width="2.4" stroke-dasharray="120 32 60 397"/></g><g><circle cx="100" cy="100" r="91.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="3 8.4"/></g></svg><img class="logo" src="rk-logo.png?v=1" alt="Reed Knapper"></div>')
    R('  <section id="about">','''  <section id="sim" hidden>
    <h2 id="simH">The next games, played 1,000 times</h2>
    <p class="muted">Each game starts from the model's line. Every result lands where that simulated final margin did.</p>
    <div class="sg" id="simG" role="group" aria-label="Pick a game"></div>
    <div class="sb"><div class="st" id="simT"></div><canvas id="simC" role="img" aria-label="Chart of simulated winning margins"></canvas><div class="ax" id="simX"></div><p class="sr" id="simR" aria-live="polite"></p>
      <div class="sa"><button type="button" class="btn primary" id="simA" style="cursor:pointer">Run it again</button><a class="btn" id="simM" href="/ratings/#board">Full matchup</a><a class="btn" href="/ratings/#bracketsim">Play out the bracket</a></div></div>
  </section>

  <section id="about">''')
    R('<script>\n(async function(){','<script>/*HJS*/</script>\n<script>\n(async function(){')
    R('if(!r.ok)return;const D=(await r.json()).docs||{};','if(!r.ok)return;const D=(await r.json()).docs||{};try{window.homeSim(D)}catch(e){console.log(e)}')
    R('if(m.combined){document.getElementById("stBt").textContent=m.combined}','if(m.combined){document.getElementById("stBt").textContent=m.combined}\n    window.homeStats()')
# social feeds (Dec 23): own X cards, TikTok player, Instagram profile + latest post
if 'id="soX"' not in s:
    R('Everything below updates on its own.','Tap like, reply or comment and it opens in that app, signed in as you.')
    R('<iframe src="https://www.youtube.com/embed/videoseries?','<iframe id="ytF" src="https://www.youtube.com/embed/videoseries?enablejsapi=1&amp;')
    i=s.index('<div class="feed x">')
    k=s.rindex('</p></div>',0,i);s=s[:k]+'</p><a class="act" id="soY" href="https://www.youtube.com/@ReedKnapperCFB/videos" target="_blank" rel="noopener">Like or comment on YouTube</a></div>'+s[k+len('</p></div>'):]
    i=s.index('<div class="feed x">');j=s.index('\n  </section>',i)+3
    H=lambda c,n,u:f'<div class="feed {c}"><div class="fh"><b>{n}</b><a href="{u}" target="_blank" rel="noopener">Follow</a></div>'
    s=s[:i]+'</div>\n    <div class="soc">\n      '+H('x','X','https://x.com/ReedKnapperCFB')+'<div id="soX" tabindex="0" role="region" aria-label="Latest posts on X"></div></div>\n      '+H('tt','TikTok','https://www.tiktok.com/@reedknappercfb')+'<div class="ttv" id="soT"></div><a class="act" id="soTl" href="https://www.tiktok.com/@reedknappercfb" target="_blank" rel="noopener">Like or comment on TikTok</a><div class="ttn" id="soTn" role="group" aria-label="Pick a video"></div></div>\n      '+H('ig','Instagram','https://www.instagram.com/reedknappercfb/')+'<div class="igg"><iframe src="https://www.instagram.com/reedknappercfb/embed/" title="Instagram profile: latest posts" loading="lazy" scrolling="no"></iframe></div><div class="igp" id="soIp"></div><a class="act" id="soIl" href="https://www.instagram.com/reedknappercfb/" target="_blank" rel="noopener">Like or comment on Instagram</a></div>\n    </div>\n  '+s[j:]
    s=re.sub(r'<script async src="https://platform\.twitter\.com/widgets\.js"[^>]*></script>\s*','',s);s=re.sub(r'<script async src="https://www\.tiktok\.com/embed\.js"></script>\s*','',s)
    i=s.index('<script>\n/* feed fallbacks');j=s.index('</script>',i);s=s[:i]+'<script>/*SOC*/'+s[j:]
i=s.index('<script>/*SOC*/');j=s.index('</script>',i);s=s[:i]+'<script>/*SOC*/\n'+open(D+'homesocial.js').read().replace('/*SOCIAL*/null',open(D+'social.json').read().strip().replace('</','<\\/'))+s[j:]
fx=open(D+'fx.css').read().split('/*SITE*/')[0].replace('/* site only from here */','')
i=s.index('/*HFX*/');j=s.index('/*HFXEND*/');s=s[:i]+'/*HFX*/\n'+fx+open(D+'home.css').read()+open(D+'field.css').read()+open(D+'homesocial.css').read()+s[j:]
i=s.index('<script>/*HJS*/');j=s.index('</script>',i);s=s[:i]+'<script>/*HJS*/\n'+open(D+'fx.js').read()+open(D+'home.js').read()+s[j:]
open(P,'w').write(s)
