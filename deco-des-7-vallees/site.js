(function(){
var $=function(i){return document.getElementById(i)},red=matchMedia('(prefers-reduced-motion:reduce)').matches,R=document.documentElement;
var T=[['Ocre','#E0923C'],['Brique','#C05A3F'],['Colza','#F0C63C'],['Pâture','#7C9C5B'],['Canche','#4F8797'],['Ardoise','#55636F'],['Craie','#F2EDE2']];
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function ombre(h,k){return'rgb('+rgb(h).map(function(v){return Math.round(v*k)}).join(',')+')'}
function encre(h){var c=rgb(h);return(.299*c[0]+.587*c[1]+.114*c[2])*.86>112?'#23160A':'#FFFFFF'}
function theme(h){R.style.setProperty('--c',h);R.style.setProperty('--cs',ombre(h,.735));R.style.setProperty('--e',encre(h))}
function lire(){try{return sessionStorage.getItem('teinte')}catch(e){return null}}
function garder(h){try{sessionStorage.setItem('teinte',h)}catch(e){}}
var hd=$('hd'),mb=$('mb');
mb.addEventListener('click',function(){var o=hd.classList.toggle('ouv');mb.setAttribute('aria-expanded',o);R.style.overflow=o?'hidden':''});
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){if(hd.classList.contains('ouv'))mb.click()})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&hd.classList.contains('ouv'))mb.click()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('.rv,.tr').forEach(function(e){io.observe(e)});
/* bandes peintes au défilement */
var ba=[].slice.call(document.querySelectorAll('.ba'));
if(ba.length){var fb=function(){ba.forEach(function(b){var r=b.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.98-r.top)/(innerHeight*.5)));k=red?1:k;b.style.setProperty('--w',(k*k*(3-2*k)*96).toFixed(2)+'%');b.classList.toggle('in',k>.74)})};addEventListener('scroll',function(){requestAnimationFrame(fb)},{passive:true});addEventListener('resize',fb);fb()}
/* le mur qui se repeint */
var c0=$('c0');
if(c0){var x=c0.getContext('2d'),L=c0.width,H=c0.height,tmp=document.createElement('canvas');tmp.width=L;tmp.height=H;var y=tmp.getContext('2d'),mk=new Image(),cur=T[0][1],rl=$('rl'),rlc=$('rlc'),anim=0,N=10,cw=L/N,dry=[];
 for(var i=0;i<N;i++)dry.push([0,1,2,3,4,5,6].map(function(){return Math.random()}));
 function poser(){var m=$('mur').getBoundingClientRect(),s=Math.max(m.width/L,m.height/H),cs=getComputedStyle(c0).objectPosition.split(' ');return{s:s,x:(m.width-L*s)*parseFloat(cs[0])/100,y:(m.height-H*s)*parseFloat(cs[1])/100}}
 function dessine(av,ap,k){y.globalCompositeOperation='source-over';y.clearRect(0,0,L,H);y.fillStyle=av;y.fillRect(0,0,L,H);
  if(ap){y.fillStyle=ap;var tot=k*N;for(var i=0;i<N;i++){var p=Math.max(0,Math.min(1,tot-i));if(!p)continue;var bas=i%2===0,e=p*(H+60);
    if(bas)y.fillRect(i*cw-5,0,cw+10,e);else y.fillRect(i*cw-5,H-e,cw+10,e+2);
    if(p<1)dry[i].forEach(function(r,j){var w=(cw+10)/7,l=14+r*46;y.globalAlpha=.55;bas?y.fillRect(i*cw-5+j*w,e-2,w*.8,l):y.fillRect(i*cw-5+j*w,H-e-l,w*.8,l+2);y.globalAlpha=1})}}
  y.globalCompositeOperation='destination-in';y.drawImage(mk,0,0,L,H);x.clearRect(0,0,L,H);x.drawImage(tmp,0,0)}
 function peindre(h,d){if(anim)cancelAnimationFrame(anim);var av=cur,t0=null;cur=h;garder(h);setTimeout(function(){theme(h)},red?0:250);
  if(red){dessine(h);return}
  rlc.setAttribute('fill',h);rl.classList.add('on');var P=poser();
  anim=requestAnimationFrame(function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/(d||2300));dessine(av,h,k);var tot=k*N,i=Math.min(N-1,Math.floor(tot)),p=tot-i,b=i%2===0,py=b?p*(H+60):H-p*(H+60);
   rl.style.left=(P.x+(i+.5)*cw*P.s)+'px';rl.style.top=(P.y+py*P.s)+'px';
   if(k<1)anim=requestAnimationFrame(f);else{anim=0;dessine(h);rl.classList.remove('on')}})}
 var bs=[].slice.call($('ch').children);
 bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(q){q.setAttribute('aria-pressed',q===b)});peindre(b.dataset.k)})});
 mk.onload=function(){var v=lire();if(v&&T.some(function(t){return t[1]===v})){cur=v;theme(v);bs.forEach(function(q){q.setAttribute('aria-pressed',q.dataset.k===v)})}
  dessine(red?cur:'#F7F5F1');if(!red){var z=cur;cur='#F7F5F1';setTimeout(function(){peindre(z,2600)},900)}};mk.src='img/masque.png';
}
/* lavage haute pression */
var cl=$('cl');
if(cl){var g=cl.getContext('2d'),sal=document.createElement('canvas'),prop=document.createElement('canvas'),sx=sal.getContext('2d'),px=prop.getContext('2d'),W,HH,bu=$('bu'),lave=0,vu=false;
 function al(a,b){return a+Math.random()*(b-a)}
 function mur(){W=cl.width=Math.min(1600,cl.clientWidth*1.2|0);HH=cl.height=W*cl.clientHeight/cl.clientWidth|0;prop.width=sal.width=W;prop.height=sal.height=HH;
  var bw=W>900?92:74,bh=W>900?30:26,j=4;px.fillStyle='#D9D0C2';px.fillRect(0,0,W,HH);
  var pal=[[176,78,56],[190,92,64],[160,66,50],[200,108,78],[150,60,48],[182,86,70]];
  for(var r=0,yy=0;yy<HH;r++,yy+=bh+j)for(var xx=(r%2?-bw/2:0)-2;xx<W;xx+=bw+j){var c=pal[Math.random()*pal.length|0],k=al(.92,1.08);px.fillStyle='rgb('+c.map(function(v){return Math.min(255,v*k)|0})+')';px.fillRect(xx,yy,bw,bh);
   px.fillStyle='rgba(255,255,255,.10)';px.fillRect(xx,yy,bw,2);px.fillStyle='rgba(0,0,0,.16)';px.fillRect(xx,yy+bh-2,bw,2);for(var q=0;q<7;q++){px.fillStyle='rgba(60,20,10,'+al(.04,.16)+')';px.fillRect(xx+al(0,bw-8),yy+al(2,bh-6),al(2,10),al(1,4))}}
  sx.clearRect(0,0,W,HH);sx.fillStyle='rgba(47,52,38,.80)';sx.fillRect(0,0,W,HH);
  for(var n=0;n<260;n++){var ox=al(0,W),oy=al(0,HH),ra=al(20,120),gr=sx.createRadialGradient(ox,oy,0,ox,oy,ra),cc=Math.random()<.5?'28,36,22':'74,84,58';gr.addColorStop(0,'rgba('+cc+','+al(.10,.34)+')');gr.addColorStop(1,'rgba('+cc+',0)');sx.fillStyle=gr;sx.fillRect(ox-ra,oy-ra,ra*2,ra*2)}
  for(n=0;n<70;n++){sx.fillStyle='rgba(20,26,16,'+al(.06,.2)+')';sx.fillRect(al(0,W),0,al(2,9),al(HH*.2,HH))}
  rend()}
 function rend(){g.drawImage(prop,0,0);g.drawImage(sal,0,0)}
 function jet(X,Y,r){sx.globalCompositeOperation='destination-out';var gr=sx.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(0,0,0,.85)');gr.addColorStop(.6,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');sx.fillStyle=gr;sx.fillRect(X-r,Y-r,r*2,r*2);sx.globalCompositeOperation='source-over'}
 var dx=null,dy=null;
 function bouge(e){var b=cl.getBoundingClientRect(),X=(e.clientX-b.left)/b.width*W,Y=(e.clientY-b.top)/b.height*HH,r=W>900?78:62;vu=true;
  if(dx!==null){var d=Math.hypot(X-dx,Y-dy),n=Math.max(1,d/18|0);for(var i=1;i<=n;i++)jet(dx+(X-dx)*i/n,dy+(Y-dy)*i/n,r)}else jet(X,Y,r);dx=X;dy=Y;rend();bu.style.opacity=.9;bu.style.left=(e.clientX-b.left)+'px';bu.style.top=(cl.offsetTop+e.clientY-b.top)+'px'}
 cl.addEventListener('pointermove',bouge);cl.addEventListener('pointerdown',bouge);cl.addEventListener('pointerleave',function(){dx=null;bu.style.opacity=0});
 mur();var lw=innerWidth;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;mur()}});
 /* démonstration au passage */
 new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=null;requestAnimationFrame(function f(t){if(vu&&dx!==null)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/2600),X=W*(.36+.6*k),Y=HH*(.58+Math.sin(k*13)*.26);jet(X,Y,W>900?84:66);rend();var b=cl.getBoundingClientRect();bu.style.opacity=k<1?.9:0;bu.style.left=X/W*b.width+'px';bu.style.top=(cl.offsetTop+Y/HH*b.height)+'px';if(k<1)requestAnimationFrame(f)})},{threshold:.45}).observe(cl);
}
/* mesurer une pièce */
var gz=$('gz');
if(gz){var v0=lire()||T[0][1];theme(v0);T.forEach(function(t){var l=document.createElement('label');l.innerHTML='<input type="radio" name="t" value="'+t[0]+'"'+(t[1]===v0?' checked':'')+'><span>'+t[0]+'</span>';$('ch').appendChild(l)});
 var f=function(n,d){return n.toFixed(d===undefined?2:d).replace('.',',')};
 function maj(){var l=+$('l').value,a=+$('a').value,h=+$('h').value,n=+$('n').value,d=new FormData(gz),o=d.getAll('o'),t=T.filter(function(q){return q[0]===d.get('t')})[0]||T[0];theme(t[1]);garder(t[1]);
  $('ol').textContent=f(l)+' m';$('oa').textContent=f(a)+' m';$('oh').textContent=f(h)+' m';$('on').textContent=n;
  var M=Math.max(0,2*(l+a)*h-n*1.6),P=l*a,S=0,s=[];if(o.indexOf('murs')>-1){S+=M;s.push('murs '+f(M,1)+' m²')}if(o.indexOf('plafond')>-1){S+=P;s.push('plafond '+f(P,1)+' m²')}if(o.indexOf('sol')>-1){S+=P;s.push('sol '+f(P,1)+' m²')}
  $('s').textContent=f(S,1)+' m²';$('dt').textContent=s.join(', ');
  var k=Math.min(760/(2*(l+a)),330/(h+a+.1)),X=(800-2*(l+a)*k)/2,Y=20+a*k+14,g='',c=t[1],mu=o.indexOf('murs')>-1,xs=[l,a,l,a],cx=X;
  var e=function(b){return b?c:'#FFFFFF'};
  g+='<rect x="'+X+'" y="20" width="'+l*k+'" height="'+a*k+'" fill="'+e(o.indexOf('plafond')>-1)+'" stroke="#1D1B19" stroke-width="2"/><text x="'+(X+l*k/2)+'" y="'+(24+a*k/2)+'" text-anchor="middle" class="q">plafond</text>';
  if(o.indexOf('sol')>-1)g+='<g transform="translate('+(X+(l+a)*k)+' 20)"><rect width="'+l*k+'" height="'+a*k+'" fill="'+c+'" fill-opacity=".45" stroke="#1D1B19" stroke-width="2" stroke-dasharray="7 5"/><text x="'+l*k/2+'" y="'+(4+a*k/2)+'" text-anchor="middle" class="q">sol</text></g>';
  xs.forEach(function(w,i){g+='<rect x="'+cx+'" y="'+Y+'" width="'+w*k+'" height="'+h*k+'" fill="'+e(mu)+'" stroke="#1D1B19" stroke-width="2"/>';
   var nb=Math.floor(n/4)+(i<n%4?1:0);for(var q=0;q<nb;q++){var ww=Math.min(.8*k,w*k*.7/nb),px=cx+(w*k)*(q+.5)/nb-ww/2,porte=i===0&&q===0;g+='<rect x="'+px+'" y="'+(porte?Y+(h-2.04)*k:Y+.5*k)+'" width="'+ww+'" height="'+(porte?2.04*k:1.15*k)+'" fill="#fff" stroke="#1D1B19" stroke-width="2"/>'}
   g+='<text x="'+(cx+w*k/2)+'" y="'+(Y+h*k+24)+'" text-anchor="middle" class="q">'+f(w)+' m</text>';cx+=w*k});
  $('pl').innerHTML='<style>.q{font:600 15px Alb,sans-serif;fill:#1D1B19}</style>'+g;
  $('sm').href='sms:+33628922657?&body='+encodeURIComponent('Bonjour, je souhaite un devis pour une pièce de '+f(l)+' m sur '+f(a)+' m, hauteur '+f(h)+' m, '+n+' ouverture'+(n>1?'s':'')+' : '+s.join(', ')+'. Idée de teinte : '+t[0]+'.')}
 gz.addEventListener('input',maj);gz.addEventListener('submit',function(e){e.preventDefault()});maj();
}
})();
