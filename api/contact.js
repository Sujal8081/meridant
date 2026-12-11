const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const clip=(s,n)=>String(s==null?'':s).trim().slice(0,n);
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  let b={};try{b=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})}catch(e){return res.status(400).json({error:'Invalid request'})}
  if(b.website)return res.json({ok:true}); // honeypot: bots fill this
  const sub=b.type==='subscribe';
  const d={name:clip(b.name,120),email:clip(b.email,200),i:clip(b.i,40),ph:clip(b.ph,40),when:clip(b.when,120),msg:clip(b.msg,5000)};
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))return res.status(400).json({error:'Please enter a valid email address'});
  if(!sub&&(!d.name||!d.msg))return res.status(400).json({error:'Please fill in your name and message'});
  if(d.ph&&!/^[+\d][\d\s().-]{6,}$/.test(d.ph))return res.status(400).json({error:'Please enter a valid phone number'});
  const key=process.env.RESEND_API_KEY,to=process.env.CONTACT_TO||'hello@meridant.in';
  if(!key)return res.status(500).json({error:'Email is not set up yet'});
  const subject=sub?'New newsletter subscriber':`New enquiry from ${d.name} (${d.i||'n/a'})`;
  const rows=sub?[['Email',d.email]]:[['Name',d.name],['Email',d.email],['Interested in',d.i],['Phone / WhatsApp',d.ph||'-'],['Best time',d.when||'-'],['Message',d.msg]];
  const html='<h2>'+esc(subject)+'</h2><table cellpadding="6">'+rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1]).replace(/\n/g,'<br>')}</td></tr>`).join('')+'</table>';
  try{
    const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from:process.env.CONTACT_FROM||'Meridant Website <onboarding@resend.dev>',to:[to],reply_to:d.email,subject,html})});
    if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||'Email service error')}
    res.json({ok:true});
  }catch(e){console.error('contact send failed',e.message);res.status(500).json({error:'Could not send your message'})}
};
