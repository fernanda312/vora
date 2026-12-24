
function enc(){try{return JSON.parse(localStorage.vora_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.vora_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,cor){let a=enc();let k=id+'|'+(cor||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:cor||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img referrerpolicy="no-referrer" src="${p.img}" onerror="this.onerror=null;this.src=this.src.split('?')[0]+'?w=480&fm=jpg&q=70'" alt="${p.nome}" loading="lazy"></div><h3>${p.nome}</h3><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));
function observar(){let els=document.querySelectorAll('.rv:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e));}
document.addEventListener('DOMContentLoaded',()=>observar());
