/* Build reedknapper.com/ratings from lftg-feed/reed.html (the source): small HTML + minified, versioned script and style files the phone can keep. */
const fs=require('fs'),crypto=require('crypto');const esb=require('/home/claude/bt/node_modules/esbuild');
const SRC=process.argv[2]||'/home/claude/lftg-feed/reed.html',OUT=process.argv[3]||'/home/claude/rkplain/ratings';
let s=fs.readFileSync(SRC,'utf8');const h=x=>crypto.createHash('sha1').update(x).digest('hex').slice(0,10);const made=[];
const put=(n,ext,body)=>{const f=`app-${n}-${h(body)}.${ext}`;fs.writeFileSync(OUT+'/'+f,body);made.push(f);return f};
s=s.replace(/<style>([\s\S]*?)<\/style>/,(m,c)=>`<link rel="stylesheet" href="${put('css','css',esb.transformSync(c,{loader:'css',minify:true,target:['safari15','chrome100']}).code)}">`);
const body=s.indexOf('<body');let i=0;const pre=[];
s=s.slice(0,body)+s.slice(body).replace(/<script>([\s\S]*?)<\/script>/g,(m,c)=>{const nm=['main','fx','brand','blocks','shell','video'][i++]||('x'+i);const code=esb.transformSync(c,{loader:'js',minifyWhitespace:true,minifySyntax:true,minifyIdentifiers:!process.env.DBG,charset:'utf8',target:'es2020'}).code;const f=put(nm,'js',code);pre.push(f);return `<script defer src="${f}"></script>`});
s=s.replace('</head>',`<link rel="preload" as="script" href="${pre[0]}"></head>`);
fs.writeFileSync(OUT+'/index.html',s);
/* keep the last build's files so a page opened before the update still works */
const L='/home/claude/gameblocks/last.json';let old=[];try{old=JSON.parse(fs.readFileSync(L))}catch(e){}const prev=old.find(x=>x.join()!==made.join())||[];const keep=new Set([...made,...prev]);
for(const f of fs.readdirSync(OUT))if(/^app-\w+-\w+\.(js|css)$/.test(f)&&!keep.has(f))fs.unlinkSync(OUT+'/'+f);
fs.writeFileSync(L,JSON.stringify([made,...old.filter(x=>x.join()!==made.join())].slice(0,2)));
console.log('html',s.length,made.map(f=>f+' '+fs.statSync(OUT+'/'+f).size).join('\n'));
