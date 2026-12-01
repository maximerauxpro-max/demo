(function(){
var hd=document.getElementById('hd'),mb=document.getElementById('mb');
function s(){hd.classList.toggle('on',scrollY>40)}addEventListener('scroll',s,{passive:true});s();
mb.addEventListener('click',function(){var o=hd.classList.toggle('ouv');mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''});
addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('ouv'))mb.click()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.16,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.rv,.tr').forEach(function(e){io.observe(e)});
var reduit=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* rideau plan / pièce */
var c=document.getElementById('cmp'),rg=document.getElementById('rg');
if(c){var la=document.getElementById('la'),lb=document.getElementById('lb');
 function pose(v){c.style.setProperty('--x',v+'%');c.style.setProperty('--r',(v*7.2)+'deg');la.style.opacity=v<26?0:1;lb.style.opacity=v>78?0:1}
 rg.addEventListener('input',function(){stop=true;pose(+rg.value)});
 var stop=false,fin=innerWidth<901?54:44,t0=null;
 pose(reduit?fin:100);rg.value=fin;
 if(!reduit)setTimeout(function(){requestAnimationFrame(function f(t){if(stop)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/2300),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;pose(100-(100-fin)*e);if(k<1)requestAnimationFrame(f)})},900);
}
/* la vis qui se serre */
var m=document.getElementById('met');
if(m){var sv=m.querySelector('.visse svg'),pas=document.getElementById('fil'),li=m.querySelectorAll('.et li'),vz=m.querySelector('.visse');
 function vis(){var r=vz.getBoundingClientRect(),h=innerHeight,k=Math.max(0,Math.min(1,(h*.95-r.top)/(h*.72)));
  var ech=r.height/120,bout=1570*ech,dep=-bout+r.width*.1,arr=r.width*.9-bout;
  sv.style.setProperty('--v',(dep+(arr-dep)*k)+'px');pas.setAttribute('patternTransform','translate('+(-k*520).toFixed(1)+' 22)');
  li.forEach(function(x,i){x.classList.toggle('ok',k>(i+.6)/5.2)})}
 addEventListener('scroll',function(){requestAnimationFrame(vis)},{passive:true});addEventListener('resize',vis);vis();if(reduit)li.forEach(function(x){x.classList.add('ok')});
}
/* galerie */
var fl=document.getElementById('fl');
if(fl){var bs=fl.querySelectorAll('button'),it=document.querySelectorAll('#mur button'),dl=document.getElementById('dl');
 function f(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===k)});it.forEach(function(i){i.classList.toggle('cache',!!k&&i.dataset.c!==k)})}
 bs.forEach(function(b){b.addEventListener('click',function(){f(b.dataset.f);scrollTo({top:document.querySelector('.tete').offsetHeight-70,behavior:'smooth'})})});
 it.forEach(function(i){i.addEventListener('click',function(){var g=dl.querySelector('img');g.src=i.dataset.s;g.alt=i.querySelector('img').alt;dl.showModal()})});
 dl.addEventListener('click',function(e){if(e.target===dl)dl.close()});
 var h=location.hash.slice(1);if(h&&fl.querySelector('[data-f="'+h+'"]'))f(h);
}
/* message */
var fo=document.getElementById('fo');
if(fo)fo.addEventListener('submit',function(e){e.preventDefault();var v=function(i){return document.getElementById(i).value.trim()},d=new FormData(fo);
 var t='Bonjour,\n\nJe souhaite parler d\'un projet : '+d.get('piece')+'.\nOù j\'en suis : '+d.get('ou')+'.\n'+(v('ville')?'Commune : '+v('ville')+'.\n':'')+(v('msg')?'\n'+v('msg')+'\n':'')+'\n'+v('nom');
 location.href='mailto:agencement@klasservis.fr?subject='+encodeURIComponent('Projet : '+d.get('piece'))+'&body='+encodeURIComponent(t)});
})();
