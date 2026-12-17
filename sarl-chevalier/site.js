(function(){
  var d=document,mb=d.getElementById("mb"),nav=d.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  /* titres : mot par mot */
  function coupe(el){var n=0;(function walk(node){[].slice.call(node.childNodes).forEach(function(c){if(c.nodeType===3){var parts=c.textContent.split(/([ \t\n\r]+)/),fr=d.createDocumentFragment();parts.forEach(function(p){if(!p)return;if(/^[ \t\n\r]+$/.test(p)){fr.appendChild(d.createTextNode(p));return}var w=d.createElement("span");w.className="w";var s=d.createElement("span");s.textContent=p;s.style.transitionDelay=(n++*0.06)+"s";w.appendChild(s);fr.appendChild(w)});node.replaceChild(fr,c)}else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})})(el)}
  d.querySelectorAll("[data-split]").forEach(coupe);
  var rv=d.querySelectorAll(".rv,[data-split]");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},1000)}else rv.forEach(function(el){el.classList.add("vu")});
  /* parallaxe, corde, en-tete */
  var par=d.querySelectorAll("[data-par]"),corde=d.getElementById("corde"),hd=d.querySelector(".hd"),t=false,calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function tour(){t=false;var h=d.documentElement,y=h.scrollTop||d.body.scrollTop,ih=innerHeight;
    if(!calme)par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>ih)return;var k=parseFloat(el.getAttribute("data-par"))||.15;el.style.transform="translate3d(0,"+((r.top+r.height/2-ih/2)*-k).toFixed(1)+"px,0)"});
    if(corde){var p=y/((h.scrollHeight-ih)||1);corde.style.setProperty("--p",Math.max(0,Math.min(1,p)).toFixed(4))}
    if(hd)hd.classList.toggle("defile",y>30)}
  addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(tour)}},{passive:true});addEventListener("resize",tour);tour();
  /* photos qui changent avec le texte */
  var its=d.querySelectorAll("[data-pin]"),pins=d.querySelectorAll(".pin figure");
  if(its.length&&pins.length&&"IntersectionObserver" in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=e.target.getAttribute("data-pin");pins.forEach(function(f){f.classList.toggle("on",f.getAttribute("data-pin")===i)});its.forEach(function(x){x.classList.toggle("actif",x===e.target)})}})},{rootMargin:"-45% 0px -45% 0px"});its.forEach(function(x){io2.observe(x)})}
  /* defilement horizontal */
  d.querySelectorAll("[data-pas]").forEach(function(b){b.addEventListener("click",function(){var tr=d.getElementById(b.getAttribute("aria-controls"));tr.scrollBy({left:parseFloat(b.getAttribute("data-pas"))*tr.clientWidth*.8,behavior:"smooth"})})});
  /* formulaire : le message se prepare tout seul */
  var f=d.querySelector("form[data-mail]");
  if(f){
    var out=d.getElementById("apercu"),mail=d.getElementById("envoi-mail"),sms=d.getElementById("envoi-sms");
    var maj=function(){
      var l=[];
      f.querySelectorAll("[data-q]").forEach(function(g){var v=[];g.querySelectorAll("input:checked").forEach(function(i){v.push(i.value)});g.querySelectorAll("input[type=text],input[type=tel],textarea").forEach(function(i){if(i.value.trim())v.push(i.value.trim())});if(v.length)l.push(g.getAttribute("data-q")+" : "+v.join(", "))});
      var s=f.getAttribute("data-intro")+"\n\n"+(l.length?l.join("\n"):"(choisissez ci-dessus)")+"\n\nPouvez-vous me recontacter ?\nMerci.";
      out.textContent=s;
      mail.href="mailto:"+f.getAttribute("data-mail")+"?subject="+encodeURIComponent(f.getAttribute("data-sujet"))+"&body="+encodeURIComponent(s);
      if(sms)sms.href="sms:"+f.getAttribute("data-sms")+"?&body="+encodeURIComponent(s);
    };
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
  }
  /* filtres et visionneuse */
  var fl=d.querySelectorAll("[data-filtre]"),items=d.querySelectorAll(".gal figure");
  fl.forEach(function(b){b.addEventListener("click",function(){var c=b.getAttribute("data-filtre");fl.forEach(function(x){x.setAttribute("aria-pressed",x===b)});items.forEach(function(it){it.hidden=!(c==="tout"||it.getAttribute("data-cat")===c)})})});
  var lb=d.getElementById("lb");
  if(lb){var li=lb.querySelector("img"),lc=lb.querySelector("p");
    items.forEach(function(it){it.addEventListener("click",function(){var im=it.querySelector("img");li.src=im.src;li.alt=im.alt;lc.textContent=it.querySelector("figcaption").textContent;lb.hidden=false;d.body.style.overflow="hidden"})});
    lb.addEventListener("click",function(){lb.hidden=true;d.body.style.overflow=""});
    d.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden){lb.hidden=true;d.body.style.overflow=""}});
  }
})();

(function(){
  var d=document,cp=d.querySelector(".coupe"),pile=d.querySelector(".pile"),lis=d.querySelectorAll(".cp li");
  if(cp&&pile){var calme=matchMedia("(prefers-reduced-motion:reduce)").matches,last=-1;
    function f(){var r=cp.getBoundingClientRect(),h=r.height-innerHeight,p=h>0?Math.max(0,Math.min(1,-r.top/h)):1,s=calme?5:Math.min(5,Math.floor(p*6.2));
      if(s===last)return;last=s;for(var i=1;i<=5;i++)pile.classList.toggle("s"+i,s>=i);lis.forEach(function(li,k){li.classList.toggle("on",k===Math.max(0,s-1))})}
    addEventListener("scroll",f,{passive:true});addEventListener("resize",f);f()}
  d.querySelectorAll(".aa").forEach(function(a){var r=a.querySelector("input");function m(){a.style.setProperty("--x",r.value+"%")}r.addEventListener("input",m);m();
    if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();var t0=null;function an(t){if(!t0)t0=t;var k=(t-t0)/1800;if(k>1||r.dataset.touche){return}r.value=50+Math.sin(k*Math.PI*2)*28;m();requestAnimationFrame(an)}requestAnimationFrame(an)},{threshold:.6});io.observe(a);r.addEventListener("pointerdown",function(){r.dataset.touche=1})}});
  var f=d.querySelector("form[data-demo]"),ok=d.getElementById("ok");
  if(f&&ok){d.getElementById("envoi-mail").addEventListener("click",function(e){e.preventDefault();ok.hidden=false;ok.querySelector("button").focus()});ok.addEventListener("click",function(e){if(e.target===ok||e.target.tagName==="BUTTON")ok.hidden=true})}
  var sr=d.getElementById("sr");
  if(sr){var o=d.getElementById("so"),v1=d.getElementById("v1"),v2=d.getElementById("v2"),v3=d.getElementById("v3"),champ=d.getElementById("surf");
    function c(){var s=+sr.value;o.textContent=s+" m²";v1.textContent=Math.round(s*0.3*1.25).toLocaleString("fr-FR")+" m³";v2.textContent=Math.round(s*0.2*2.1).toLocaleString("fr-FR")+" t";v3.textContent="soit environ "+Math.max(1,Math.ceil(s*0.3*1.25/8))+" bennes de 8 m³";
      if(champ){champ.value=s+" m² environ";champ.dispatchEvent(new Event("input",{bubbles:true}))}}
    sr.addEventListener("input",c);setTimeout(c,60)}
})();
