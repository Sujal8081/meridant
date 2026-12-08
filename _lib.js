const c=require('crypto');
const sec=()=>process.env.SESSION_SECRET||'';
const sig=e=>c.createHmac('sha256',sec()).update(String(e)).digest('hex');
exports.make=()=>{const e=Date.now()+8*36e5;return e+'.'+sig(e)};
exports.ok=req=>{
  const m=(req.headers.cookie||'').match(/(?:^|; )mt=(\d+)\.([a-f0-9]{64})/);
  if(!m||sec().length<16||+m[1]<Date.now())return false;
  const a=Buffer.from(sig(m[1])),b=Buffer.from(m[2]);
  return a.length===b.length&&c.timingSafeEqual(a,b);
};
exports.hash=s=>c.createHash('sha256').update(String(s)).digest();
exports.cookie=(v,age)=>`mt=${v}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${age}`;
