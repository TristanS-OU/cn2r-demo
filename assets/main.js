(function(){
  var burger=document.querySelector('.burger'),nav=document.getElementById('nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open);
      burger.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
      document.body.style.overflow=open?'hidden':'';
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('open')){burger.click();burger.focus();}
    });
  }

  // Apparition douce au scroll (désactivée si reduced-motion ou pas d'IntersectionObserver)
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('[data-rv],.head,.trust li,.points li,.faq details,.cta .wrap>*,.facts div').forEach(function(el,i){
      el.classList.add('rv');
      el.style.transitionDelay=(i%4)*60+'ms';
      io.observe(el);
    });
  }

  // Carte de zone : les bulles déplacent le pin et la bulle active passe en rouge
  var zm=document.getElementById('zonemap'),zc=document.getElementById('zonecap');
  if(zm){
    var fig=zm.parentNode;
    document.querySelectorAll('.zchips button').forEach(function(btn){
      btn.addEventListener('click',function(){
        document.querySelectorAll('.zchips button').forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false');});
        fig.classList.add('swap');
        zm.src='https://www.google.com/maps?q='+encodeURIComponent(btn.getAttribute('data-q'))+'&z='+btn.getAttribute('data-z')+'&hl=fr&output=embed';
        if(zc)zc.textContent=btn.getAttribute('data-cap');
        var done=function(){fig.classList.remove('swap');};
        zm.onload=done;setTimeout(done,1500);
      });
    });
  }

  // Formulaires : ouvre le client mail avec le message pré-rempli tant qu'aucun endpoint n'est branché.
  document.querySelectorAll('form[data-mailto]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(f.querySelector('.hp input').value){return;}
      var d=new FormData(f),lines=[];
      d.forEach(function(v,k){if(k!=='website'&&v){lines.push(f.querySelector('[name="'+k+'"]').getAttribute('data-label')+' : '+v);}});
      var sub=encodeURIComponent(f.getAttribute('data-subject'));
      var body=encodeURIComponent(lines.join('\n'));
      var ok=f.querySelector('.ok');if(ok){ok.classList.add('show');ok.focus();}
      window.location.href='mailto:'+f.getAttribute('data-mailto')+'?subject='+sub+'&body='+body;
    });
  });
})();
