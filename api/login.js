const L=require('./_lib'),c=require('crypto');
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).end();
  const pw=process.env.ADMIN_PASSWORD;
  if(!pw||(process.env.SESSION_SECRET||'').length<16)return res.status(500).json({error:'Server not configured'});
  let b={};try{b=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})}catch(e){}
  if(!c.timingSafeEqual(L.hash(b.password||''),L.hash(pw))){
    await new Promise(r=>setTimeout(r,1500));
    return res.status(401).json({error:'Wrong password'});
  }
  res.setHeader('Set-Cookie',L.cookie(L.make(),28800));
  res.json({ok:true});
};
