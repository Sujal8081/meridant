const L=require('./_lib');
const KEYS={stats:1,aboutStats:1,cases:1,posts:1,tests:1,faqs:1,team:1,contact:0};
const gh=()=>({u:`https://api.github.com/repos/${process.env.GITHUB_REPO}/contents/content.json`,b:process.env.GITHUB_BRANCH||'main',h:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'User-Agent':'meridant-admin',Accept:'application/vnd.github+json'}});
const valid=d=>{
  if(!d||typeof d!=='object')return false;
  const ks=Object.keys(KEYS);if(Object.keys(d).length!==ks.length)return false;
  const s=v=>typeof v==='string'&&v.length<60000;
  for(const k of ks){
    if(KEYS[k]){if(!Array.isArray(d[k])||d[k].length>100)return false;for(const it of d[k])if(!it||typeof it!=='object'||!Object.values(it).every(s))return false}
    else if(!d[k]||!Object.values(d[k]).every(s))return false;
  }
  return true;
};
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(!L.ok(req))return res.status(401).json({error:'Not logged in'});
  const g=gh();
  try{
    const r=await fetch(g.u+'?ref='+g.b,{headers:g.h}),j=await r.json();
    if(!r.ok)throw new Error(j.message);
    if(req.method==='GET')return res.json(JSON.parse(Buffer.from(j.content,'base64').toString('utf8')));
    if(req.method==='POST'){
      if(req.headers['x-admin']!=='1')return res.status(403).json({error:'Forbidden'});
      const d=typeof req.body==='string'?JSON.parse(req.body):req.body;
      if(!valid(d))return res.status(400).json({error:'Invalid content'});
      const p=await fetch(g.u,{method:'PUT',headers:g.h,body:JSON.stringify({message:'Update content from admin',content:Buffer.from(JSON.stringify(d,null,1)).toString('base64'),sha:j.sha,branch:g.b})});
      if(!p.ok)throw new Error((await p.json()).message);
      return res.json({ok:true});
    }
    res.status(405).end();
  }catch(e){res.status(500).json({error:e.message})}
};
module.exports.valid=valid;
