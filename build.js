const fs=require('fs'),path=require('path');
fs.mkdirSync('assets',{recursive:true});
for(const f of fs.readdirSync('assets-b64')){
  if(!f.endsWith('.txt')) continue;
  const out=f.slice(0,-4);
  fs.writeFileSync(path.join('assets',out),Buffer.from(fs.readFileSync(path.join('assets-b64',f),'utf8').trim(),'base64'));
}
console.log('assets decoded');
