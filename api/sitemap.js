const sl=s=>(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
module.exports=async(req,res)=>{
  const base='https://'+(req.headers.host||'meridant.vercel.app');
  let urls=['','/services','/case-studies','/blog','/about','/contact'];
  try{const r=await fetch(base+'/content.json'),D=await r.json();urls=urls.concat(D.posts.map(p=>'/blog/'+(p.slug||sl(p.title))))}catch(e){}
  res.setHeader('Content-Type','application/xml; charset=utf-8');res.setHeader('Cache-Control','s-maxage=3600');
  res.send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`<url><loc>${base}${u}</loc></url>`).join('\n')+'\n</urlset>');
};
