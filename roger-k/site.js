(function(){
  var hd=document.getElementById('hd'),mb=document.getElementById('mb'),nav=document.getElementById('nav'),gr=document.getElementById('grad');
  var calme=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sc(){hd.classList.toggle('sc',scrollY>20);if(gr&&!calme)gr.style.setProperty('--s',(scrollY*.35)%1200)} sc(); addEventListener('scroll',sc,{passive:true});
  mb&&mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);hd.classList.toggle('menu',o)});
  nav&&nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);hd.classList.remove('menu')}});

  // règle graduée : un repère tous les 10 cm
  if(gr){var h='';for(var k=1;k<60;k++)h+='<i style="left:'+(k*120+4)+'px">'+(k*10)+'</i>';gr.innerHTML=h}

  // apparitions
  var rv=document.querySelectorAll('.rv,.fin');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el)})}
  else rv.forEach(function(el){el.classList.add('vu')});

  // relevé : le trait se dessine, puis la photo apparaît
  var r=document.getElementById('releve'),t=[];
  function joue(){
    t.forEach(clearTimeout);t=[];
    r.classList.remove('trace','reel','anno');void r.offsetWidth;
    if(calme){r.classList.add('trace','reel','anno');return}
    t.push(setTimeout(function(){r.classList.add('trace')},250));
    t.push(setTimeout(function(){r.classList.add('reel')},2500));
    t.push(setTimeout(function(){r.classList.add('anno')},3900));
  }
  if(r){joue();var rj=document.getElementById('rejoue');rj&&rj.addEventListener('click',joue)}

  // bois / PVC
  var M={bois:['Le bois',"La matière des maisons de caractère : elle se lasure ou se peint, se répare, et vieillit avec la maison.",[['Aspect','Veinage visible, teinte au choix'],['Entretien','Une lasure ou une peinture de temps en temps'],['On le voit sur',"Les façades en brique, les longères, l'ancien"]]],
         pvc:['Le PVC',"Le choix du quotidien tranquille : un entretien réduit, un coup d'éponge, et une bonne tenue face à l'humidité de la côte.",[['Aspect','Profils nets, blanc ou teinté'],['Entretien',"Un coup d'éponge"],['On le voit sur','La rénovation, les maisons exposées au vent salé']]]};
  var og=document.getElementById('onglets');
  if(og){
    var tabs=og.querySelectorAll('button'),mt=document.getElementById('matT'),ib=document.getElementById('imgBois'),ip=document.getElementById('imgPvc'),lbl=document.getElementById('lbl');
    tabs.forEach(function(b){b.addEventListener('click',function(){
      var k=b.dataset.m;if(og.dataset.m===k)return;og.dataset.m=k;
      tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});
      ib.classList.toggle('off',k==='pvc');ip.classList.toggle('off',k!=='pvc');
      lbl.innerHTML='Planche 02 · <b>'+(k==='pvc'?'PVC':'bois')+'</b>';
      var d=M[k],dl='';d[2].forEach(function(l){dl+='<div><dt>'+l[0]+'</dt><dd>'+l[1]+'</dd></div>'});
      mt.classList.remove('swap');void mt.offsetWidth;mt.classList.add('swap');
      mt.innerHTML='<h3>'+d[0]+'</h3><p>'+d[1]+'</p><dl class="nomen">'+dl+'</dl>';
    })});
  }

  // croquis
  var f=document.getElementById('f');
  if(f){
    var svg=document.getElementById('croquis'),n=1,msg=document.getElementById('msg'),sms=document.getElementById('sms'),ct=document.getElementById('cartT'),vr=document.querySelectorAll('#vrai img');
    var NOM={'fenetre':'fenêtre','porte-fenetre':'porte-fenêtre','porte':"porte d'entrée"},PL={'fenetre':'fenêtres','porte-fenetre':'portes-fenêtres','porte':"portes d'entrée"};
    function val(k){return (f.querySelector('input[name='+k+']:checked')||{}).value}
    function dessine(q){
      var t=val('type'),v=+val('v'),m=val('m'),cl=m==='PVC'?'pvc':'bois';
      var W=t==='fenetre'?200:(t==='porte'?150:200),H=t==='fenetre'?230:300,x=(300-W)/2,y=t==='fenetre'?60:30;
      if(t==='porte')v=1;
      var s='<defs><pattern id="veine2" width="40" height="300" patternUnits="userSpaceOnUse"><rect width="40" height="300" fill="#b07a45"/><path d="M5 0 C12 80 0 160 8 300 M18 0 C26 100 12 190 22 300 M31 0 C36 90 26 200 34 300" stroke="#8e5a2c" stroke-width="2" fill="none" opacity=".7"/></pattern></defs>';
      s+='<path class="o" d="M'+(x-14)+' '+(y-16)+' H'+(x+W+14)+'" /><text class="t" x="150" y="'+(y-22)+'">L</text>';
      s+='<path class="o" d="M'+(x+W+20)+' '+y+' V'+(y+H)+'" /><text class="t" x="'+(x+W+32)+'" y="'+(y+H/2)+'">H</text>';
      s+='<rect class="c '+cl+'" x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'"/>';
      var b=14,iw=(W-2*b-(v-1)*b)/v;
      for(var i=0;i<v;i++){var vx=x+b+i*(iw+b);
        if(t==='porte'){s+='<rect class="c '+cl+'" x="'+(vx)+'" y="'+(y+b)+'" width="'+iw+'" height="'+(H-2*b)+'"/><rect class="v" x="'+(vx+18)+'" y="'+(y+b+18)+'" width="'+(iw-36)+'" height="'+(H*0.35)+'"/><rect class="c" x="'+(vx+18)+'" y="'+(y+b+18)+'" width="'+(iw-36)+'" height="'+(H*0.35)+'"/><circle class="c" cx="'+(vx+iw-14)+'" cy="'+(y+H*0.55)+'" r="4"/>';}
        else{s+='<rect class="v" x="'+vx+'" y="'+(y+b)+'" width="'+iw+'" height="'+(H-2*b)+'"/><rect class="c" x="'+vx+'" y="'+(y+b)+'" width="'+iw+'" height="'+(H-2*b)+'"/>';
          var cx=i===0?vx+iw:vx;s+='<path class="o" d="M'+(i===0?vx:vx+iw)+' '+(y+b)+' L'+cx+' '+(y+H/2)+' L'+(i===0?vx:vx+iw)+' '+(y+H-b)+'"/>';
          if(t==='porte-fenetre')s+='<path class="c" d="M'+vx+' '+(y+H*0.62)+' H'+(vx+iw)+'"/>';}
      }
      s+='<path class="c" d="M'+(x-20)+' '+(y+H+6)+' H'+(x+W+20)+'"/>';
      if(!q){svg.innerHTML=s;svg.classList.remove('anim');void svg.getBoundingClientRect();if(!calme)svg.classList.add('anim');}
      var cle=t+'-'+(m==='PVC'?'pvc':'bois');
      vr.forEach(function(im){im.classList.toggle('off',im.dataset.k!==cle);if(im.dataset.k===cle)im.removeAttribute('loading')});
      ct.textContent=NOM[t].charAt(0).toUpperCase()+NOM[t].slice(1)+' · '+(m==='à conseiller'?'matière à voir':m);
      var vl=document.getElementById('ville').value.trim(),nm=document.getElementById('nom').value.trim();
      var txt='Bonjour,\n'+(nm?'Ici '+nm+'. ':'')+"Je cherche "+n+' '+(n>1?PL[t]:NOM[t])+(t!=='porte'?' à '+v+' '+(v>1?'vantaux':'vantail'):'')+', '+(m==='à conseiller'?'matière à conseiller':'en '+m)+(vl?', à '+vl:'')+'.\nPouvez-vous me rappeler pour un devis ?';
      msg.textContent=txt;sms.href='sms:+33614291881?&body='+encodeURIComponent(txt);
      f.querySelectorAll('input[name=v]').forEach(function(r){r.disabled=t==='porte';r.parentNode.style.opacity=t==='porte'?.4:1});
    }
    f.addEventListener('change',function(e){if(e.target.type!=='text')dessine()});f.addEventListener('input',function(e){if(e.target.type==='text')dessine(1)});
    document.getElementById('plus').onclick=function(){n=Math.min(20,n+1);document.getElementById('n').textContent=n;dessine()};
    document.getElementById('moins').onclick=function(){n=Math.max(1,n-1);document.getElementById('n').textContent=n;dessine()};
    dessine();
  }
})();
