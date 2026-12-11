const P=document.body.dataset.p,$=(s,r=document)=>[...r.querySelectorAll(s)];
const L=[['/','Home','index'],['/services','Services','services'],['/case-studies','Case Studies','case-studies'],['/blog','Blog','blog'],['/about','About','about']];
const logo='<a class="logo" href="/"><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0A1B4D"/><path d="M8 23V10l8 8 8-8v13" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 5c4 5 4 17 0 22" fill="none" stroke="#5CC8FF" stroke-width="1.5"/></svg><span>mer<i>i</i>dant</span></a>';
$('#h')[0].outerHTML=`<header><div class="w bar">${logo}<nav>${L.map(l=>`<a href="${l[0]}" class="${l[2]==P?'on':''}">${l[1]}</a>`).join('')}</nav><a class="btn" href="/contact">Book a call</a><button class="mb" aria-label="Menu" onclick="this.closest('header').classList.toggle('open')">☰</button></div></header>`;
$('#f')[0].outerHTML=`<footer><div class="w"><div class="cols"><div>${logo}<p style="margin-top:12px">Careers for professionals. Growth for brands.<br>One partner, two services.</p></div><div><p class="fh">Company</p><a href="/about">About</a><a href="/case-studies">Case Studies</a><a href="/blog">Blog</a><a href="/contact">Contact</a></div><div><p class="fh">Services</p><a href="/services">Career placement (HR)</a><a href="/services">SEO &amp; content</a><a href="/services">Social &amp; paid ads</a><a href="/services">Branding &amp; web</a></div><div><p class="fh">Contact</p><a href="mailto:hello@meridant.in">hello@meridant.in</a><a data-tel data-ft hidden href="#"></a><a href="https://meridant.in">meridant.in</a><span>Serving the USA</span></div></div><div class="legal">© 2026 Meridant. All rights reserved.</div></div></footer>`;
$('[data-cta]').forEach(e=>e.outerHTML=`<section><div class="w"><div class="cta rv"><h2>${e.dataset.cta}</h2><p>${e.dataset.s}</p><div class="row" style="justify-content:center"><a class="btn o" href="/contact">Book a free call</a><a class="btn" href="/contact">Send a message</a></div></div></div></section>`);
fetch('/content.json').then(r=>r.json()).then(D=>{const sl=s=>(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),im=(u,sh,fo,ds,df)=>{const s=sh||ds||'landscape',f=fo||df||'center',A={square:'1/1',portrait:'4/5',landscape:'16/10',short:'2/1',circle:'1/1'};return ` style="aspect-ratio:${A[s]||'16/10'};${s=='circle'?'border-radius:50%;':''}${u?`background:url('${u}') center ${f} / cover`:''}"`},C=D.cases.map(c=>[c.cat,c.client,c.title,c.desc,[c.n1,c.l1,c.n2,c.l2],c.img,c.shape,c.focus]),B=D.posts.map(p=>[p.cat,p.read,p.title,'/blog/'+(p.slug||sl(p.title)),p.img,p.shape,p.focus]);
const R={stats:s=>`<div><b data-n="${s.n}">${s.n}</b>${s.label}</div>`,tests:t=>`<div class="card rv"><p>★★★★★</p><h3 style="margin-top:8px">“${t.q}”</h3><p>${t.name} · ${t.role}</p></div>`,faqs:(f,i)=>`<details${i?'':' open'}><summary>${f.q}</summary><p>${f.a}</p></details>`,team:t=>`<div class="card rv"><div class="img tm"${im(t.img,t.shape,t.focus,'square','top')}></div><h3>${t.name}</h3><p>${t.role}</p>${/^https:\/\//.test(t.linkedin||'')?`<a class="in" href="${t.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile of ${t.name}">LinkedIn →</a>`:''}</div>`};
$('[data-r]').forEach(e=>{const k=e.dataset.r;e.innerHTML=D[k].map(R[k=='aboutStats'?'stats':k]).join('')});$('[data-k]').forEach(e=>e.textContent=D.contact[e.dataset.k]);
const cc=x=>`<a class="card rv" href="/contact" data-c="${x[0]}"><div class="img"${im(x[5],x[6],x[7])}></div><span class="chip">${x[0]}</span><small>${x[1]}</small><h3 style="margin-top:10px">${x[2]}</h3><p>${x[3]}</p><div class="mini"><div><b data-n="${x[4][0]}">${x[4][0]}</b>${x[4][1]}</div><div><b>${x[4][2]}</b>${x[4][3]}</div></div></a>`;
const bc=x=>`<a class="card rv" href="${x[3]}" data-c="${x[0]}"><div class="img"${im(x[4],x[5],x[6])}></div><span class="chip">${x[0]}</span><small>${x[1]}</small><h3 style="margin-top:10px">${x[2]}</h3></a>`;
$('#cases').forEach(e=>e.innerHTML=C.slice(0,+e.dataset.max||6).map(cc).join(''));
$('#posts').forEach(e=>e.innerHTML=B.map(bc).join(''));
$('.chips button').forEach(b=>b.onclick=()=>{$('.chips button').forEach(x=>x.classList.toggle('on',x==b));$('[data-c]').forEach(c=>c.style.display=b.dataset.f=='All'||c.dataset.c==b.dataset.f?'':'none')});
const ph=(D.contact.phone||'').trim(),dg=ph.replace(/\D/g,'');
if(dg.length>=7){$('[data-if=phone]').forEach(e=>e.hidden=false);$('[data-tel]').forEach(a=>{a.href='tel:+'+dg;if(a.hasAttribute('data-ft'))a.textContent=ph,a.hidden=false})}
$('#feat').forEach(e=>{const p=D.posts[0];if(!p)return;const x=B[0];e.innerHTML=`<a class="card mist split" href="${x[3]}" style="padding:24px;align-items:center;display:grid"><div class="img"${im(x[4],x[5],x[6])}></div><div><span class="tag">Featured · ${p.cat}</span><h2 style="font-size:32px">${p.title}</h2><p class="p">${p.excerpt||''} ${p.read}.</p><span class="btn o">Read article</span></div></a>`});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);setTimeout(()=>t.classList.add('in'),(t.dataset.d||0)*80);
if(t.dataset.n){const m=t.dataset.n.match(/^([^\d]*)([\d.]+)(.*)$/);if(!m)return;const T=+m[2],s=performance.now(),f=n=>{const k=Math.min((n-s)/1600,1);t.textContent=m[1]+(T%1?(T*k).toFixed(1):Math.round(T*k))+m[3];k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}}),{threshold:.2});
$('.rv,[data-n]').forEach((e,i)=>{e.dataset.d=i%4;io.observe(e)});
});
const hd=$('header')[0];addEventListener('scroll',()=>{hd.classList.toggle('s',scrollY>80);document.documentElement.style.setProperty('--y',Math.min(scrollY,600)/10)},{passive:true});
addEventListener('mousemove',e=>$('.fl').forEach((f,i)=>f.style.translate=`${(e.clientX/innerWidth-.5)*(i+1)*-12}px 0`));

$('form[data-form]').forEach(f=>{
 const q=new URLSearchParams(location.search).get('i'),sel=f.querySelector('select[name=i]');
 if(q&&sel){const o=[...sel.options].find(x=>x.value.toLowerCase().startsWith(q.toLowerCase()));if(o)sel.value=o.value}
 f.onsubmit=async e=>{
  e.preventDefault();
  const m=f.querySelector('.fm'),b=f.querySelector('button[type=submit]'),say=(t,ok)=>{if(m){m.textContent=t;m.style.color=ok?'#166534':'#991b1b'}};
  if(!f.checkValidity()){f.reportValidity();return}
  const d=Object.fromEntries(new FormData(f));d.type=f.dataset.form;
  b.disabled=true;const t=b.textContent;b.textContent='Sending…';say('');
  try{
   const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}),j=await r.json().catch(()=>({}));
   if(!r.ok)throw new Error(j.error||'Something went wrong');
   f.reset();say(d.type=='subscribe'?'Thanks! You are subscribed.':'Thank you! We have your message and will reply within 24 hours.',1);
  }catch(x){say((x.message||'Could not send')+'. Please email hello@meridant.in directly.')}
  b.disabled=false;b.textContent=t;
 }
});
