from PIL import Image,ImageDraw
import json
def mk(src,out,bg,round_):
    a=Image.open(src).convert('RGBA')
    for n,s,f in [('icon-192.png',192,1),('icon-512.png',512,1),('icon-maskable.png',512,.8),('icon-180.png',180,1)]:
        im=Image.new('RGBA',(s,s),bg);k=int(s*f*(.92 if round_ else 1));b=a.resize((k,k),Image.LANCZOS);im.paste(b,((s-k)//2,(s-k)//2),b);im=im.convert('RGB')
        im.quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).save(out+'/'+n) if s>200 else im.save(out+'/'+n)
    h=a.resize((96,96),Image.LANCZOS);h.save(out+'/mark-96.png')
def man(out,name,short,bg,url):
    json.dump({"id":url,"name":name,"short_name":short,"description":"College football picks, power ratings, game previews, player props and a CFP bracket simulator.","start_url":"./?src=app#home","scope":"./","display":"standalone","orientation":"any","background_color":bg,"theme_color":bg,"categories":["sports"],
     "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}],
     "shortcuts":[{"name":"Picks","url":"./#bets"},{"name":"Bracket simulator","url":"./#bracketsim"},{"name":"All games","url":"./#board"}]},open(out+'/manifest.webmanifest','w'),indent=1)
R='/home/claude/reedknapper/ratings';L='/home/claude/lftg-feed'
mk('/home/claude/reedknapper/rk-logo.png',R,(13,17,23,255),True);mk(L+'/brand.png',L,(3,10,43,255),False)
man(R,'Reed Knapper Ratings','Reed Knapper','#0d1117','/ratings/');man(L,'LFTG Performance Index','LFTG','#030a2b','/')
