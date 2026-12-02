(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  /* apparition au défilement */
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},800);
  /* thermostat */
  var deg=document.getElementById("deg");
  if(deg){
    var t=20,root=document.documentElement,arc=document.getElementById("arc"),mode=document.getElementById("mode"),mot=document.getElementById("hmot");
    var ST=[[59,167,219],[242,163,58],[232,87,42]];function col(k){var x=k*2,i=Math.min(1,Math.floor(x)),f=x-i,a=ST[i],b=ST[i+1];return a.map(function(v,j){return Math.round(v+(b[j]-v)*f)})}
    function rend(){var k=(t-16)/8,c=col(k);root.style.setProperty("--hot","rgb("+c+")");root.style.setProperty("--glow","rgba("+c+",.24)");deg.textContent=t;arc.style.strokeDasharray=(4+k*71).toFixed(1)+" 100";
      if(t<=18){mode.textContent="Clim réversible";mot.textContent="bien au frais"}else if(t<=21){mode.textContent="Pompe à chaleur";mot.textContent="bien chaud"}else{mode.textContent="Chauffage";mot.textContent="tout chaud"}}
    document.getElementById("plus").addEventListener("click",function(){if(t<24){t++;rend()}});
    document.getElementById("moins").addEventListener("click",function(){if(t>16){t--;rend()}});
    rend();
    /* petite démonstration automatique au chargement */
    var seq=[19,18,19,20,21,22,21,20],i=0,auto=setInterval(function(){t=seq[i++];rend();if(i>=seq.length)clearInterval(auto)},650);
    ["plus","moins"].forEach(function(id){document.getElementById(id).addEventListener("click",function(){clearInterval(auto)})});
  }
  /* page projet */
  var f=document.getElementById("f");
  if(f){
    var out=document.getElementById("phrase"),sms=document.getElementById("sms");
    function maj(){var d=new FormData(f),v=function(k){return (d.get(k)||"").toString().trim()};
      var s="Bonjour Atout Énergie, il faudrait "+v("faire")+" "+v("quoi")+" dans "+v("ou")+(v("ville")?" à "+v("ville"):"")+". Pouvez-vous me rappeler pour un devis ?"+(v("nom")?" "+v("nom"):"");
      out.textContent=s;sms.href="sms:+33618518046?&body="+encodeURIComponent(s)}
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
  }
})();
