/* guest links for the private site. node guest.js add "Name" | off "Name" | list   (then publish) */
const fs=require('fs'),cr=require('crypto'),B='/home/claude/reedknapper/ratings/',L='/home/claude/private/guests.json',K=fs.readFileSync('/home/claude/private/rk_key','utf8').trim();let G=[];try{G=JSON.parse(fs.readFileSync(L))}catch(e){}
const [,,c,n]=process.argv,id=t=>cr.createHash('sha256').update(Buffer.from(t,'base64url')).digest('hex').slice(0,12);
if(c==='add'){const raw=cr.randomBytes(32),t=raw.toString('base64url'),iv=cr.randomBytes(12),x=cr.createCipheriv('aes-256-gcm',raw,iv),d=Buffer.concat([x.update(K),x.final(),x.getAuthTag()]);fs.writeFileSync(B+`g-${id(t)}.json`,JSON.stringify({n:iv.toString('base64url'),c:d.toString('base64url')}));G.push({name:n,t,made:new Date().toISOString()});console.log('https://reedknapper.com/ratings/#g='+t)}
else if(c==='off'){for(const g of G)if(g.name===n&&!g.off){fs.rmSync(B+`g-${id(g.t)}.json`,{force:true});g.off=new Date().toISOString();console.log('off',n)}}
else console.log(G.map(g=>g.name+(g.off?' (off)':'')).join('\n'));
fs.writeFileSync(L,JSON.stringify(G));fs.chmodSync(L,0o600);
