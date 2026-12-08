const L=require('./_lib');
module.exports=(req,res)=>{res.setHeader('Set-Cookie',L.cookie('',0));res.json({ok:true})};
