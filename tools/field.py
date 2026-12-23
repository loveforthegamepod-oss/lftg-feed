# Builds field.css: football-field sidelines for the page gutters and a faceted texture for the header (Dec 22, 2026)
import random,urllib.parse,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
f=TTFont('/home/claude/bt/node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2');gs=f.getGlyphSet();cm=f.getBestCmap()
def glyph(ch):
    g=gs[cm[ord(ch)]];p=SVGPathPen(gs,ntos=lambda v:str(int(round(v))));g.draw(p);return p.getCommands(),g.width
CAP=f['OS/2'].sCapHeight if getattr(f['OS/2'],'sCapHeight',0) else 1434
uri=lambda s:'url("data:image/svg+xml,'+urllib.parse.quote(s,safe=" =:/;,()'#@+*!$&?").replace('#','%23').replace('"',"'")+'")'
W,Y,N=720,120,['10','20','30','40','50','40','30','20','10','G']   # tile width, px per 5 yards, numbers down the page
H=Y*2*len(N)
def side(left):
    o=[];X=lambda d:W-d if left else d            # d = distance from the content edge
    o.append(f'<defs><linearGradient id="g" x1="{1 if left else 0}" x2="{0 if left else 1}"><stop stop-color="#fff" stop-opacity=".16"/><stop offset=".3" stop-color="#cfe6ff" stop-opacity=".1"/><stop offset="1" stop-color="#cfe6ff" stop-opacity=".02"/></linearGradient><linearGradient id="m" x1="{1 if left else 0}" x2="{0 if left else 1}"><stop stop-color="#79c0ff" stop-opacity=".07"/><stop offset="1" stop-color="#79c0ff" stop-opacity=".015"/></linearGradient></defs>')
    x0=0 if left else 30
    for i in range(0,len(N)*2,2): o.append(f'<path fill="url(#m)" d="M{x0} {i*Y}h{W-30}v{Y}h-{W-30}z"/>')
    o.append(f'<path fill="#fff" fill-opacity=".15" d="M{X(30)-(0 if not left else 4)} 0h4v{H}h-4z"/>')
    d=''.join(f'M{x0} {i*Y-1}h{W-30}v3h-{W-30}z' for i in range(len(N)*2));o.append(f'<path fill="url(#g)" d="{d}"/>')
    t=''.join(f'M{X(42) if not left else X(56)} {i*24-1}h14v2h-14z' for i in range(H//24) if i%5);o.append(f'<path fill="#cfe6ff" fill-opacity=".2" d="{t}"/>')
    S=78/CAP;cx=X(112)
    for i,n in enumerate(N):
        cy=i*2*Y+Y;gl=[glyph(c) for c in n];gap=16
        o.append(f'<g transform="translate({cx} {cy}) rotate({90 if left else -90})" fill="#dcecff" fill-opacity=".125">')
        ws=[w*S for _,w in gl];xs=[-gap/2-ws[0],gap/2] if len(n)==2 else [-ws[0]/2]
        for (p,w),x in zip(gl,xs): o.append(f'<path transform="translate({x:.1f} 39) scale({S:.4f} {-S:.4f})" d="{p}"/>')
        if len(n)==2 and n!='50':
            up=-1 if i<4 else 1                 # arrow points to the nearer goal line (top of the page first)
            up*=1 if left else -1;ax=up*(gap/2+ws[0]+16);o.append(f'<path d="M{ax:.0f} -9v18l{up*17} -9z"/>')
        o.append('</g>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}">'+''.join(o)+'</svg>'
def facets(seed,w=760,h=80,flip=False):
    r=random.Random(seed);c,rw=14,3;P=[[(0 if i==0 else w if i==c else i*w/c+r.uniform(-17,17),0 if j==0 else h if j==rw else j*h/rw+r.uniform(-9,9)) for i in range(c+1)] for j in range(rw+1)]
    o=[]
    for j in range(rw):
        for i in range(c):
            a,b,d,e=P[j][i],P[j][i+1],P[j+1][i],P[j+1][i+1];T=[(a,b,d),(b,e,d)] if r.random()<.5 else [(a,b,e),(a,e,d)]
            for q in T:
                x=sum(v[0] for v in q)/3/w;k=max(0,1-x)**1.15           # fades toward the middle of the bar
                v=r.random();op=(.03+.2*v*v)*k
                if op<.006: continue
                col='#fff' if v>.72 else '#79c0ff' if v>.3 else '#1f6feb'
                pts=''.join(('M' if n==0 else 'L')+f'{(w-u[0]) if flip else u[0]:.0f} {u[1]:.0f}' for n,u in enumerate(q))
                o.append(f'<path fill="{col}" fill-opacity="{op:.3f}" stroke="#fff" stroke-opacity="{.09*k:.3f}" stroke-width=".7" d="{pts}z"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="none">'+''.join(o)+'</svg>'
css=f'''
/* ---------- field sidelines + faceted header (field.py) ---------- */
html body>header{{background-image:{uri(facets(7))},{uri(facets(21,flip=True))},linear-gradient(90deg,#1b2634,#161d28 28%,#161d28 72%,#1b2634)!important;background-repeat:no-repeat!important;background-size:min(46%,760px) 100%,min(46%,760px) 100%,100% 100%!important;background-position:left,right,0 0!important}}
@media(min-width:1360px){{body{{position:relative;min-height:100vh}}
body::before,body::after{{content:"";position:absolute;top:0;bottom:0;width:calc(50% - 550px);z-index:-1;pointer-events:none;background-repeat:repeat-y}}
body::before{{left:0;background-image:{uri(side(True))};background-position:right 70px}}body::after{{right:0;background-image:{uri(side(False))};background-position:left 70px}}}}
@media print{{body::before,body::after{{display:none}}}}
'''
open('/home/claude/gameblocks/field.css','w').write(css);print('field.css',len(css))
