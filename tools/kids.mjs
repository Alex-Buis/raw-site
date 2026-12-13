import {parse} from 'parse5';import fs from 'fs';
const doc=parse(fs.readFileSync(process.argv[2],'utf8'));
const find=(n,f)=>{if(f(n))return n;for(const c of n.childNodes||[]){const r=find(c,f);if(r)return r}};
const xdc=find(doc,n=>n.tagName==='x-dc');
const root=xdc.childNodes.find(n=>n.tagName==='div')||xdc.childNodes.find(n=>n.tagName&&n.tagName!=='helmet');
for(const c of root.childNodes){ if(!c.tagName)continue; const a=Object.fromEntries(c.attrs.map(x=>[x.name,x.value])); console.log(c.tagName,a.class||'',a.id||'',(a.style||'').slice(0,60)); }
