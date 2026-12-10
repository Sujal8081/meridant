const L=require('./_lib');
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).end();
  if(!L.ok(req))return res.status(401).json({error:'Not logged in'});
  if(req.headers['x-admin']!=='1')return res.status(403).json({error:'Forbidden'});
  try{
    const d=typeof req.body==='string'?JSON.parse(req.body):req.body;
    const buf=Buffer.from(String((d&&d.data)||''),'base64');
    if(buf.length<100||buf.length>2*1024*1024)return res.status(400).json({error:'Image must be under 2 MB'});
    if(!(buf[0]===0xFF&&buf[1]===0xD8))return res.status(400).json({error:'Only JPEG images are accepted'});
    const name=String(d.name||'image').toLowerCase().replace(/\.[^.]+$/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'image';
    const path=`uploads/${Date.now()}-${name}.jpg`;
    const r=await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}/contents/${path}`,{method:'PUT',headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'User-Agent':'meridant-admin',Accept:'application/vnd.github+json'},body:JSON.stringify({message:'Upload image from admin',content:buf.toString('base64'),branch:process.env.GITHUB_BRANCH||'main'})});
    const j=await r.json();if(!r.ok)throw new Error(j.message);
    res.json({path:'/'+path});
  }catch(e){res.status(500).json({error:e.message})}
};
