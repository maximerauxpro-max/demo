(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* devis : le message se compose en direct */
  var f=document.getElementById("dv");if(!f)return;
  var msg=document.getElementById("msg"),sms=document.getElementById("sms"),mail=document.getElementById("mail");
  function liste(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" et "+a[a.length-1]}
  function m(){
    var q=[].slice.call(f.querySelectorAll('input[name=q]:checked')).map(function(i){return i.value});
    var t=(f.querySelector('input[name=t]:checked')||{}).value||"";
    var v=document.getElementById("ville").value.trim(),n=document.getElementById("nom").value.trim();
    var s="Bonjour Nicolas,\nJe souhaite un devis pour "+(q.length?liste(q):"un projet")+", "+t+"."+(v?"\nC'est à "+v+".":"")+"\nPouvez-vous me rappeler ?"+(n?"\n"+n:"");
    msg.textContent=s;
    sms.href="sms:+33677637998?&body="+encodeURIComponent(s);
    mail.href="mailto:sasnicofermetures@gmail.com?subject="+encodeURIComponent("Demande de devis"+(v?" - "+v:""))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",m);f.addEventListener("change",m);m();
})();
