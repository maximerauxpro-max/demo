(function(){
var $=function(i){return document.getElementById(i)},red=matchMedia('(prefers-reduced-motion:reduce)').matches;
var hd=$('hd'),mb=$('mb');
mb.addEventListener('click',function(){var o=hd.classList.toggle('ouv');mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''});
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){if(hd.classList.contains('ouv'))mb.click()})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('ouv'))mb.click()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv,.im').forEach(function(e){io.observe(e)});
/* verre */
var h=$('hero');
if(h){var vin=$('vin'),v2=$('vin2'),bie=$('bie'),mou=$('mou'),verre=$('verre'),px=0,tx=0,nv=400,nb=620,cv=232,cb=118,t=0,actif=true,k0=red?1:0;
 var bl=[];for(var i=0;i<15;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',196+i*8.2);c.setAttribute('r',13+((i*7)%9));mou.appendChild(c);bl.push(c)}
 var re=document.createElementNS('http://www.w3.org/2000/svg','rect');re.setAttribute('x',196);re.setAttribute('width',120);re.setAttribute('height',44);mou.appendChild(re);
 function onde(x0,x1,y,a,f,p,til){var d='M'+x0+' 720';for(var x=x0;x<=x1;x+=7){d+='L'+x+' '+(y+Math.sin(x*f+p)*a+(x-200)*til).toFixed(1)}return d+'L'+x1+' 720Z'}
 function pas(){t+=.016;tx+=(px-tx)*.06;nv+=(cv-nv)*(k0?.2:.022);nb+=(cb-nb)*(k0?.2:.02);var til=tx*.34,am=3+Math.abs(tx)*7+Math.max(0,(nv-cv)*.03);
  vin.setAttribute('d',onde(60,206,nv,am,.045,t*2.2,til));v2.setAttribute('d',onde(60,206,nv+10,am*.8,.05,t*1.7+2,til*.7));
  bie.setAttribute('d',onde(194,330,nb+26,am*.6,.05,t*2,til));
  bl.forEach(function(c,i){c.setAttribute('cy',(nb-4+Math.sin(t*1.4+i)*2.4+(196+i*8.2-200)*til*.6).toFixed(1))});re.setAttribute('y',nb-6);
  if(actif)requestAnimationFrame(pas)}
 new IntersectionObserver(function(e){var a=e[0].isIntersecting;if(a&&!actif){actif=true;pas()}actif=a}).observe(h);pas();
 if(matchMedia('(hover:hover)').matches&&!red){h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;px=(x-.5)*2;h.classList.toggle('v',x<.4);h.classList.toggle('b',x>.6);cv=x<.4?196:232;cb=x>.6?86:118});
  h.addEventListener('pointerleave',function(){px=0;h.classList.remove('v','b');cv=232;cb=118})}
 else if(!red){addEventListener('scroll',function(){px=Math.sin(scrollY/90)*.5},{passive:true})}
}
var par=$('par');if(par&&!red){var fp=function(){var r=par.parentNode.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)par.style.setProperty('--py',(-(innerHeight-r.top)/(innerHeight+r.height)*10.5).toFixed(2)+'%')};addEventListener('scroll',function(){requestAnimationFrame(fp)},{passive:true});fp()}
/* étiquette */
var fo=$('fo');if(fo){var sec=$('choisir');
 function maj(){var d=new FormData(fo),q=d.get('q'),o=d.get('o'),p=$('pl').value.trim();sec.classList.toggle('v',q==='vin');
  $('e1').textContent=q==='vin'?'Un vin':'Une bière';$('e2').textContent='pour '+o;$('e3').textContent=p||'Caves du Brasseur, Saint-Martin';
  var m='Bonjour, je cherche '+(q==='vin'?'un vin':'une bière')+' pour '+o+'.'+(p?' '+p+'.':'');
  $('sms').href='sms:+33602387996?&body='+encodeURIComponent(m);$('ml').href='mailto:jules@lescavesdesaintmartin.com?subject='+encodeURIComponent('Une demande')+'&body='+encodeURIComponent(m)}
 fo.addEventListener('input',maj);fo.addEventListener('submit',function(e){e.preventDefault()});
 document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(){fo.querySelector('[value='+a.dataset.go+']').checked=true;maj()})});maj()}
/* caisse */
var r=$('r');if(r){var n=['vide','un vin','une bière'],bs=[].slice.call(r.children);
 function bilan(){var v=0,b=0;bs.forEach(function(x){v+=x.dataset.e==='1';b+=x.dataset.e==='2'});var s=[];if(v)s.push(v+' vin'+(v>1?'s':''));if(b)s.push(b+' bière'+(b>1?'s':''));
  $('rec').textContent=s.length?s.join(' et ')+'.':'La caisse est vide.';$('cs').href='sms:+33602387996'+(s.length?'?&body='+encodeURIComponent('Bonjour, je voudrais composer un coffret : '+s.join(' et ')+'.'):'')}
 bs.forEach(function(x,i){x.addEventListener('click',function(){var e=(+x.dataset.e+1)%3;x.dataset.e=e;x.setAttribute('aria-label','Case '+(i+1)+' : '+n[e]);bilan()})});
 if(!red)[1,2,1,0,2].forEach(function(e,i){setTimeout(function(){if(e){bs[i].dataset.e=e;bs[i].setAttribute('aria-label','Case '+(i+1)+' : '+n[e]);bilan()}},500+i*220)});bilan()}
})();
