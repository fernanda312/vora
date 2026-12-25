function enc(){try{return JSON.parse(localStorage.vora_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.vora_enc=JSON.stringify(a);var n=a.reduce(function(s,i){return s+i.qty},0);var c=document.getElementById('encCount');if(c)c.textContent='';}
function adicionar(id,cor){var a=enc();var k=id+'|'+(cor||'');var f=a.find(function(i){return i.key===k});if(f)f.qty++;else a.push({key:k,id:id,tam:cor||'',qty:1});guardarEnc(a);var m=document.getElementById('addMsg');if(m){m.textContent='Adicionado à encomenda.';m.classList.add('show');}}
function imgSrc(s){return (window.IMG&&window.IMG[s])||s}
function fmt(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT'}
function card(p,i){return '<a class="row rv" style="transition-delay:'+(Math.min(i,6)*110)+'ms" href="produto.html?id='+p.id+'"><div class="ph"><img src="'+imgSrc(p.img)+'" alt="'+p.nome+'" loading="lazy"></div><h3>'+p.nome+'</h3><p class="tag">'+p.tag+'</p><div class="rowfoot"><span class="price">'+fmt(p.preco)+'</span><span class="more">Saber mais</span></div></a>'}
function observar(){var els=document.querySelectorAll('.rv:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');setTimeout(function(){e.target.style.transitionDelay='0ms'},950);io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -3% 0px'});els.forEach(function(e){io.observe(e)});}
document.querySelectorAll('img[src^="img/"]').forEach(function(im){im.src=imgSrc(im.getAttribute('src'))});
document.addEventListener('DOMContentLoaded',function(){guardarEnc(enc());observar();var h=document.querySelector('header');addEventListener('scroll',function(){if(h)h.classList.toggle('scrolled',scrollY>8)},{passive:true});});

/* VORA v8: rails deslizam sozinhos devagar, param ao tocar */
function autoRail(r){
 if(!r||r.dataset.auto)return;r.dataset.auto='1';
 var dir=1,pauseUntil=Date.now()+900,last=performance.now();
 function hold(){pauseUntil=Date.now()+3500}
 r.addEventListener('pointerdown',hold,{passive:true});
 r.addEventListener('touchstart',hold,{passive:true});
 r.addEventListener('wheel',hold,{passive:true});
 r.addEventListener('mouseenter',function(){pauseUntil=Date.now()+999999});
 r.addEventListener('mouseleave',function(){pauseUntil=Date.now()+600});
 function step(now){
  var dt=Math.min(50,now-last);last=now;
  var rect=r.getBoundingClientRect();
  var visible=rect.bottom>80&&rect.top<innerHeight-40;
  if(visible&&Date.now()>pauseUntil&&r.scrollWidth>r.clientWidth+10){
   r.scrollLeft+=dir*dt*0.045;
   if(r.scrollLeft>=r.scrollWidth-r.clientWidth-2)dir=-1;
   if(r.scrollLeft<=1)dir=1;
  }
  requestAnimationFrame(step);
 }
 requestAnimationFrame(step);
}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.rail,.list').forEach(autoRail)});
