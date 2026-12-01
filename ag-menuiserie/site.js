(function(){
var $=function(i){return document.getElementById(i)},red=matchMedia('(prefers-reduced-motion:reduce)').matches;
var hd=$('hd'),mb=$('mb');
mb.addEventListener('click',function(){var o=hd.classList.toggle('ouv');mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''});
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){if(hd.classList.contains('ouv'))mb.click()})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('ouv'))mb.click()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('.rv,.im,.tr').forEach(function(e){io.observe(e)});
/* volet de l'accueil */
var vo=$('vo');
if(vo){var v=100,cib=100,an=0,bs=[].slice.call(document.querySelectorAll('.inter button')),pas=28;
 function pose(){vo.style.setProperty('--v',v.toFixed(2)+'%')}
 function actif(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===k)})}
 function va(c,k){cib=c;actif(k);if(red){v=c;pose();actif('');return}if(!an){var t0=null;an=requestAnimationFrame(function f(t){if(!t0)t0=t;var dt=Math.min(40,t-t0);t0=t;var s=dt*.031;v+=Math.max(-s,Math.min(s,cib-v));pose();if(Math.abs(cib-v)>.05)an=requestAnimationFrame(f);else{an=0;actif('')}})}}
 bs.forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.v;if(k==='m')va(7,'m');else if(k==='d')va(100,'d');else{cib=v;actif('')}})});
 pose();if(red){v=7;pose()}else setTimeout(function(){if(cib===100)va(7,'m')},1100);
}
/* trois ouvertures */
var os=[].slice.call(document.querySelectorAll('.o'));
if(os.length){os.forEach(function(o){o.addEventListener('click',function(){o.dataset.m=1;o.classList.toggle('open');o.setAttribute('aria-expanded',o.classList.contains('open'))})});
 var i2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!e.target.dataset.m){var o=e.target;setTimeout(function(){if(!o.dataset.m){o.classList.add('open');o.setAttribute('aria-expanded','true')}},innerWidth>900?350+os.indexOf(o)*420:350);i2.unobserve(o)}})},{threshold:.55});os.forEach(function(o){i2.observe(o)})}
/* le volet de fin descend au défilement */
var fin=$('fin');
if(fin){var vf=$('vf');function ff(){var r=fin.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.72-r.top)/(innerHeight*.5)));if(red)k=1;vf.style.setProperty('--v',(6+k*94)+'%');fin.style.setProperty('--o',Math.max(0,(k-.82)/.18).toFixed(2))}addEventListener('scroll',function(){requestAnimationFrame(ff)},{passive:true});addEventListener('resize',ff);ff()}
/* dessiner */
var fo=$('fo');
if(fo){var der='fenêtre';
 function m(n){return(n/100).toFixed(2).replace('.',',')+' m'}
 function maj(){var d=new FormData(fo),t=d.get('t');
  if(t!==der){var p={'fenêtre':[120,125],'porte':[90,215],'baie coulissante':[300,220]}[t];$('l').value=p[0];$('h').value=p[1];der=t}
  var l=+$('l').value,h=+$('h').value,vv=d.get('v'),c=d.get('c'),co={anthracite:'#33393F',blanc:'#FFFFFF',noir:'#111315',bordeaux:'#6B1B33'}[c],tr=c==='blanc'?'#8b9298':'#15181b';
  $('ol').textContent=m(l);$('oh').textContent=m(h);
  var sol=450,k=1,X=250+(500-l*k)/2,al=t==='fenêtre'?Math.max(0,Math.min(95,Math.max(90,215-h))):0;if(al+h>285)al=Math.max(0,285-h);
  var ech=Math.min(1.9,500/l,400/Math.max(al+h+(vv==='sans volet'?0:22),180));k=ech;X=250+(500-l*k)/2;var Y=sol-(al+h)*k,w=l*k,H=h*k,e=Math.max(6,7*k),g='';
  g+='<rect width="800" height="'+sol+'" fill="#EDEEEE"/><rect y="'+sol+'" width="800" height="70" fill="#C3C6C6"/>';
  var sh=175*k,sx=118;g+='<g transform="translate('+sx+' '+(sol-sh)+') scale('+(sh/175)+')" fill="#A9AFB3"><circle cx="0" cy="13" r="12"/><path d="M-21 34q0-7 8-7h26q8 0 8 7l4 58h-9l-4-44v46l3 81h-13l-4-72h-2l-4 72h-13l3-81V48l-4 44h-9z"/></g>';
  g+='<defs><linearGradient id="vg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCE9F7"/><stop offset=".5" stop-color="#A9C6EA"/><stop offset="1" stop-color="#CFE0F3"/></linearGradient></defs>';
  if(vv!=='sans volet'){var q=20*k;g+='<rect x="'+(X-4)+'" y="'+(Y-q)+'" width="'+(w+8)+'" height="'+q+'" fill="'+co+'" stroke="'+tr+'" stroke-width="1.5"/>'}
  g+='<rect x="'+X+'" y="'+Y+'" width="'+w+'" height="'+H+'" fill="'+co+'" stroke="'+tr+'" stroke-width="2"/>';
  var nb=t==='porte'?1:t==='fenêtre'?(l>150?3:l>80?2:1):(l>260?3:2),pw=(w-e*2)/nb;
  for(var i=0;i<nb;i++){var px=X+e+i*pw,py=Y+e,ph=H-e*(t==='porte'?1.2:2);
   if(t==='porte'){g+='<rect x="'+(px+2)+'" y="'+py+'" width="'+(pw-4)+'" height="'+ph+'" fill="'+co+'" stroke="'+tr+'" stroke-width="1.5"/><rect x="'+(px+pw*.56)+'" y="'+(py+ph*.1)+'" width="'+pw*.2+'" height="'+ph*.78+'" fill="url(#vg)"/><rect x="'+(px+pw*.9)+'" y="'+(py+ph*.42)+'" width="4" height="'+ph*.2+'" rx="2" fill="#C9CED2"/>'}
   else{g+='<rect x="'+(px+e*.5)+'" y="'+(py+e*.5)+'" width="'+(pw-e)+'" height="'+(ph-e)+'" fill="url(#vg)" stroke="'+tr+'" stroke-width="1.5"/>';
    var gx=px+e*.5,gy=py+e*.5,gw=pw-e,gh=ph-e;
    if(t==='fenêtre'){var dr=nb===1||i===nb-1;g+='<path d="M'+(dr?gx:gx+gw)+' '+gy+'L'+(dr?gx+gw:gx)+' '+(gy+gh/2)+'L'+(dr?gx:gx+gw)+' '+(gy+gh)+'" fill="none" stroke="#33393F" stroke-width="1.3" stroke-dasharray="7 6" opacity=".6"/>'}
    else if(nb<3||i!==1){var s=i===0?1:-1,mx=gx+gw/2;g+='<path d="M'+(mx-s*26)+' '+(gy+gh/2)+'h'+(s*52)+'m'+(-s*11)+' -9l'+(s*11)+' 9l'+(-s*11)+' 9" fill="none" stroke="#33393F" stroke-width="1.8" opacity=".7"/>'}}}
  if(t==='fenêtre'&&al>0)g+='<rect x="'+(X-10)+'" y="'+(Y+H)+'" width="'+(w+20)+'" height="'+Math.max(5,6*k)+'" fill="#B3B7B8"/>';
  g+='<g stroke="#6B1B33" stroke-width="1.6" fill="none"><path d="M'+X+' '+(sol+24)+'H'+(X+w)+'M'+X+' '+(sol+15)+'v18M'+(X+w)+' '+(sol+15)+'v18"/><path d="M'+(X-34)+' '+Y+'V'+(Y+H)+'M'+(X-43)+' '+Y+'h18M'+(X-43)+' '+(Y+H)+'h18"/></g><g font-family="PS,sans-serif" font-weight="700" font-size="19" fill="#6B1B33"><text x="'+(X+w/2)+'" y="'+(sol+54)+'" text-anchor="middle">'+m(l)+'</text><text x="'+(X-48)+'" y="'+(Y+H/2)+'" text-anchor="middle" transform="rotate(-90 '+(X-48)+' '+(Y+H/2)+')">'+m(h)+'</text></g>';
  $('dz').innerHTML=g;
  $('sm').href='sms:+33670709731?&body='+encodeURIComponent('Bonjour, je souhaite un devis : '+t+', largeur '+m(l)+', hauteur '+m(h)+', '+vv+', idée de teinte '+c+'.')}
 fo.addEventListener('input',maj);fo.addEventListener('submit',function(e){e.preventDefault()});maj();
}
})();
