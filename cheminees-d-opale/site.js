(function(){
  var d=document,root=d.documentElement,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var mb=d.getElementById("mb"),nav=d.getElementById("nav"),hd=d.getElementById("hd");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  requestAnimationFrame(function(){setTimeout(function(){d.body.classList.add("ready")},60)});

  /* apparitions */
  var rv=d.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});

  /* défilement : en-tête + porte du foyer */
  var porte=d.getElementById("porte"),pf=d.getElementById("porteF"),tick=false;
  function onScroll(){tick=false;var y=scrollY;if(hd)hd.classList.toggle("sc",y>30||!d.getElementById("hero"));
    if(porte&&pf&&!red){var r=porte.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)*1.35));pf.style.setProperty("--k",k.toFixed(3));pf.parentNode.style.setProperty("--k",k.toFixed(3))}}
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

  /* lueur qui suit le pointeur (ordinateur) */
  var lu=d.getElementById("lueur");
  if(lu&&matchMedia("(pointer:fine)").matches&&!red){addEventListener("pointermove",function(e){lu.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"},{passive:true})}

  /* rail des trois familles : indicateur */
  var rail=d.getElementById("rail"),ri=d.querySelectorAll("#railI i");
  if(rail&&ri.length){rail.addEventListener("scroll",function(){var i=Math.round(rail.scrollLeft/(rail.scrollWidth-rail.clientWidth)*(ri.length-1));ri.forEach(function(x,j){x.classList.toggle("on",j===i)})},{passive:true})}

  /* braises qui montent */
  var teinte=[255,138,61];
  var cv=d.getElementById("braises");
  if(cv&&!red){
    var cx=cv.getContext("2d"),W,H,P=[],dpr=Math.min(2,devicePixelRatio||1),src={x:.5,y:.8,w:.5};
    function rs(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);var f=d.getElementById("foyer");if(!f){src={x:.5,y:1.02,w:1}}else{var a=f.getBoundingClientRect(),b=cv.getBoundingClientRect();src={x:(a.left+a.width/2-b.left)/W,y:(a.top+a.height*.75-b.top)/H,w:a.width/W*.6}}}
    rs();addEventListener("resize",rs);setTimeout(rs,1800);
    function nv(){return{x:(src.x+(Math.random()-.5)*src.w)*W,y:src.y*H,r:Math.random()*1.9+.5,v:Math.random()*.9+.35,d:Math.random()*6.28,a:Math.random()*.6+.4,l:0}}
    for(var i=0;i<46;i++){var p=nv();p.y=Math.random()*src.y*H;P.push(p)}
    var visB=true;new IntersectionObserver(function(e){visB=e[0].isIntersecting}).observe(cv);
    (function f(){requestAnimationFrame(f);if(!visB||d.hidden)return;cx.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){var p=P[i];p.y-=p.v;p.d+=.025;p.x+=Math.sin(p.d)*.45;var k=p.y/(src.y*H);
        if(p.y<-10){P[i]=nv();continue}
        cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fillStyle="rgba("+teinte.join(",")+","+(p.a*Math.max(0,Math.min(1,k))).toFixed(3)+")";cx.fill()}})();
  }

  /* flammes (WebGL) dans la vitre du foyer */
  var mode={h:.95,c:0},cible={h:.95,c:0},mx=.5,mxC=.5;
  var fc=d.getElementById("feu");
  if(fc){
    var gl=fc.getContext("webgl",{antialias:false,alpha:false,preserveDrawingBuffer:false});
    if(gl){
      var vs="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
      var fs="precision mediump float;uniform vec2 R;uniform float T,C,H,M;"+
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}"+
      "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}"+
      "void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=vec2((uv.x-.5)*asp,uv.y);"+
      "p.x+=(M-.5)*uv.y*uv.y*.5;"+
      "float sp=mix(1.9,1.2,C);vec2 q=vec2(p.x*mix(4.2,6.,C),p.y*mix(2.6,3.6,C)-T*sp);"+
      "float w=fbm(q*.7+vec2(0.,-T*.4));float f=fbm(q+vec2(w*2.2,w*.8));"+
      "float y=uv.y/H;float wid=(mix(.8,.46,C)*asp*.5+.06)*(.8+.45*n(vec2(p.x*3.,T*.7)));"+
      "float side=1.-smoothstep(wid*.15,wid,abs(p.x)*(1.+y*2.2));"+
      "float body=f*1.8-y*1.22+.06;"+
      "float d=smoothstep(.04,.62,body*side);d*=smoothstep(1.05,.15,y);"+
      "vec3 c=mix(vec3(.035,.015,.01),vec3(.5,.06,.01),smoothstep(.0,.2,d));"+
      "c=mix(c,vec3(.98,.32,.05),smoothstep(.18,.48,d));c=mix(c,vec3(1.,.62,.18),smoothstep(.48,.75,d));c=mix(c,vec3(1.,.9,.62),smoothstep(.82,1.,d));"+
      "float bed=exp(-uv.y*18.)*(1.-smoothstep(.0,wid*1.6,abs(p.x)))*.45;c+=vec3(.8,.22,.03)*bed;"+
      "c+=vec3(.22,.05,.01)*(1.-uv.y)*.3;c=min(c,vec3(1.,.95,.8));"+
      "gl_FragColor=vec4(c,1.);}";
      function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
      var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
      if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
        gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
        var al=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
        var uR=gl.getUniformLocation(pr,"R"),uT=gl.getUniformLocation(pr,"T"),uC=gl.getUniformLocation(pr,"C"),uH=gl.getUniformLocation(pr,"H"),uM=gl.getUniformLocation(pr,"M");
        function taille(){var s=Math.min(1.25,devicePixelRatio||1)*.7;fc.width=Math.max(2,fc.clientWidth*s|0);fc.height=Math.max(2,fc.clientHeight*s|0);gl.viewport(0,0,fc.width,fc.height)}
        taille();addEventListener("resize",taille);
        var visF=true,t0=performance.now();new IntersectionObserver(function(e){visF=e[0].isIntersecting}).observe(fc);
        function dessine(now){mode.h+=(cible.h-mode.h)*.04;mode.c+=(cible.c-mode.c)*.04;mx+=(mxC-mx)*.05;
          gl.uniform2f(uR,fc.width,fc.height);gl.uniform1f(uT,(now-t0)/1000);gl.uniform1f(uC,mode.c);gl.uniform1f(uH,mode.h);gl.uniform1f(uM,mx);gl.drawArrays(gl.TRIANGLES,0,3)}
        if(red){dessine(t0+4000)}else{(function f(now){requestAnimationFrame(f);if(!visF||d.hidden)return;dessine(now)})(t0)}
        var hero=d.getElementById("hero");
        if(hero){hero.addEventListener("pointermove",function(e){var r=fc.getBoundingClientRect();mxC=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))},{passive:true});hero.addEventListener("pointerleave",function(){mxC=.5})}
      }
    }
  }

  /* bois / granulés / les deux */
  var T={bois:["La flamme haute, le crépitement, l'odeur du bûcher : le feu à l'ancienne, avec le rendement d'un appareil d'aujourd'hui.",[255,138,61],{h:.95,c:0}],
    granules:["Un réservoir, un thermostat, une programmation : le poêle à granulés s'allume avant votre retour et règle la chaleur tout seul.",[255,186,92],{h:.62,c:1}],
    deux:["Certains appareils acceptent les deux : bûches le week-end, granulés en semaine. Le showroom vous montre lesquels.",[255,160,72],{h:.8,c:.5}]};
  var bs=d.querySelectorAll(".choix button"),ct=d.getElementById("choixT"),pill=d.getElementById("pill"),foyer=d.getElementById("foyer");
  bs.forEach(function(b,i){b.addEventListener("click",function(){bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});var t=T[b.dataset.c];
    if(ct){ct.style.opacity=0;setTimeout(function(){ct.textContent=t[0];ct.style.opacity=1},220)}
    teinte=t[1];cible=t[2];root.style.setProperty("--flamme",t[1].join(","));if(pill)pill.style.transform="translateX("+(i*100)+"%)";if(foyer)foyer.dataset.c=b.dataset.c})});
  if(ct)ct.style.transition="opacity .25s";

  /* page Trouver mon feu : une question à la fois */
  var f=d.getElementById("f");
  if(f){
    var qs=f.querySelectorAll(".q"),cur=0,pi=d.getElementById("progI"),et=d.getElementById("etapeN"),pv=d.getElementById("prec"),nx=d.getElementById("suiv"),res=d.getElementById("res");
    var rT=d.getElementById("rT"),rP=d.getElementById("rP"),rI=d.getElementById("rImg"),rM=d.getElementById("rMail");
    function montre(i){cur=i;qs.forEach(function(q,j){q.classList.toggle("on",j===i)});var fin=i>=qs.length;res.classList.toggle("on",fin);
      pi.style.width=(fin?100:(i+1)/qs.length*100)+"%";et.textContent=fin?"Votre piste":"Question "+(i+1)+" sur "+qs.length;
      pv.disabled=i===0;nx.hidden=fin;nx.disabled=!fin&&!qs[i].querySelector("input:checked");if(fin){maj()}}
    function maj(){var D=new FormData(f),v=function(k){return (D.get(k)||"").toString()};
      var ex=v("existant"),env=v("envie"),co=v("comb"),t,p,img;
      if(ex==="une cheminée ouverte"){t=co==="granulés"?"L'insert à granulés":"L'insert";p="Il se glisse dans votre cheminée ouverte : vous gardez l'âtre, mais la chaleur reste enfin dans la maison.";img="insert-ardoise"}
      else if(env==="programmer et oublier"||co==="granulés"){t="Le poêle à granulés";p="Réservoir, thermostat et programmation : la maison est chaude quand vous rentrez, sans allumer de feu.";img="granules"}
      else if(env==="un objet design"){t="Le poêle suspendu";p="Accroché au mur ou au plafond, il libère le sol et devient la pièce maîtresse du séjour.";img="suspendu"}
      else {t="Le poêle à bois";p="Une grande vitre, de belles flammes et la chaleur douce du bois, pour "+(v("surface")||"votre pièce")+".";img="salon"}
      if(rT.textContent!==t){rI.style.opacity=0;setTimeout(function(){rI.src="img/"+img+".jpg";rI.style.opacity=1},250)}
      rT.textContent=t;rP.textContent=p;
      var msg="Bonjour, je cherche un feu pour une pièce de "+(v("surface")||"…")+". Chez moi il y a "+(ex||"…")+", je voudrais surtout "+(env||"…")+", combustible : "+(co||"…")+". Votre piste : "+t.toLowerCase()+". Quand puis-je passer au showroom ?";
      rM.href="mailto:chemopa@orange.fr?subject="+encodeURIComponent("Rendez-vous au showroom")+"&body="+encodeURIComponent(msg)}
    f.addEventListener("change",function(e){nx.disabled=false;maj();if(e.target.type==="radio"){setTimeout(function(){montre(cur+1)},red?0:380)}});
    pv.addEventListener("click",function(){if(cur>0)montre(cur-1)});
    nx.addEventListener("click",function(){montre(cur+1)});
    d.getElementById("refaire").addEventListener("click",function(){f.reset();montre(0)});
    montre(0);
  }
})();
