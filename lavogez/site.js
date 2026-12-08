(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* configurateur d'escalier */
  var f=document.getElementById("cfg");if(!f)return;
  var plan=document.getElementById("plan"),txt=document.getElementById("txt"),a=document.getElementById("envoi");
  var dessins={
    "droit":'<rect x="70" y="20" width="60" height="160"/>'+[40,60,80,100,120,140,160].map(function(y){return '<path d="M70 '+y+'h60"/>'}).join("")+'<path class="fl" d="M100 170V30m-8 10l8-10 8 10"/>',
    "quart tournant":'<path d="M40 20h50v110h90v50H40z"/>'+[40,60,80,100].map(function(y){return '<path d="M40 '+y+'h50"/>'}).join("")+'<path d="M90 130L40 180M90 130v50M110 130v50M130 130v50M150 130v50"/><path class="fl" d="M170 155H75Q65 155 65 140V30m-8 10l8-10 8 10"/>',
    "demi-tour":'<path d="M20 20h60v160H20zM120 20h60v160H120zM80 130h40v50H80z"/>'+[40,60,80,100,120].map(function(y){return '<path d="M20 '+y+'h60M120 '+y+'h60"/>'}).join("")+'<path class="fl" d="M150 30v120q0 15-15 15H65q-15 0-15-15V40m-8 10l8-10 8 10"/>',
    "à définir ensemble":'<circle cx="100" cy="100" r="70"/><path class="fl" d="M80 80a20 20 0 1 1 28 18c-6 3-8 8-8 14M100 138v2"/>'
  };
  function val(n){var x=f.querySelector('input[name="'+n+'"]:checked');return x?x.value:""}
  function v(id){return document.getElementById(id).value.trim()}
  function maj(){
    var fo=val("forme"),ma=val("mat"),h=v("h"),tl=v("tl"),tw=v("tw"),vi=v("ville"),no=v("nom");
    plan.innerHTML=dessins[fo]||"";
    var s="Bonjour,\n\nJe souhaite un devis pour un escalier :\n- forme : "+fo+"\n- matière : "+ma;
    if(h)s+="\n- hauteur à monter : "+h+" cm";
    if(tl||tw)s+="\n- trémie : "+(tl||"?")+" x "+(tw||"?")+" cm";
    if(vi)s+="\n- commune : "+vi;
    s+="\n\nMerci de me recontacter."+(no?"\n"+no:"");
    txt.textContent=s;
    a.href="mailto:contact@lavogez.fr?subject="+encodeURIComponent("Projet d'escalier"+(vi?" - "+vi:""))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
