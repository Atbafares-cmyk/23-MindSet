/* ============================================================
   23 MindSet — script partagé
   ============================================================ */
(function(){
  var KEY = '23ms-theme';

  /* Thème : clair par défaut ; on applique le choix mémorisé s'il existe */
  try{
    var saved = localStorage.getItem(KEY);
    document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  }catch(e){}

  /* Bascule clair / sombre */
  window.toggleTheme = function(){
    var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', cur);
    try{ localStorage.setItem(KEY, cur); }catch(e){}
  };

  document.addEventListener('DOMContentLoaded', function(){
    /* Fond de la barre de navigation au défilement */
    var head = document.getElementById('head');
    function onScroll(){
      if(window.scrollY > 20){ head.classList.add('scrolled'); }
      else { head.classList.remove('scrolled'); }
    }
    if(head){ window.addEventListener('scroll', onScroll); onScroll(); }

    /* Menu mobile */
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');
    if(burger && menu){
      burger.addEventListener('click', function(){ menu.classList.toggle('open'); });
      menu.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){ menu.classList.remove('open'); });
      });
    }

    /* Apparition au défilement */
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    },{threshold:0.12});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  });
})();

/* Année automatique dans le footer */
document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});

/* Formulaire de contact (Web3Forms) */
(function(){
  var cf=document.getElementById('contactForm');
  if(!cf)return;
  var status=document.getElementById('formStatus');
  cf.addEventListener('submit',function(e){
    e.preventDefault();
    status.textContent='Envoi en cours…';
    fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(cf)})
      .then(function(r){return r.json();})
      .then(function(res){
        if(res.success){cf.reset();status.textContent='Merci, votre message a bien été envoyé. Je vous réponds au plus vite.';}
        else{status.textContent='Une erreur est survenue. Réessayez, ou écrivez-moi via LinkedIn.';}
      })
      .catch(function(){status.textContent='Une erreur est survenue. Réessayez, ou écrivez-moi via LinkedIn.';});
  });
})();

/* Programmes : imprimer une seule fiche */
document.querySelectorAll('[data-print]').forEach(function(b){
  if(b===document.body)return;
  b.addEventListener('click',function(){
    document.querySelectorAll('.prog').forEach(function(p){p.classList.toggle('to-print',p.id===b.getAttribute('data-print'));});
    document.body.setAttribute('data-print','1');
    window.print();
  });
});
window.addEventListener('afterprint',function(){document.body.removeAttribute('data-print');});

/* Apparition un par un : méthode, domaines, modalités */
(function(){
  if(!('IntersectionObserver' in window))return;
  [['.timeline','.step'],['.domains-grid','.domain'],['.modalites','.modalite']].forEach(function(g){
    document.querySelectorAll(g[0]).forEach(function(box){
      var items=[].slice.call(box.querySelectorAll(g[1]));
      if(items.length<2)return;
      var row=items[0].offsetTop===items[1].offsetTop, shown=0;
      box.classList.add('seq');
      items.forEach(function(el,i){el.classList.add('seq-item');if(row)el.style.setProperty('--i',i);});
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting)return;
          io.unobserve(e.target);
          if(row){box.classList.add('go');items.forEach(function(el){el.classList.add('in');});}
          else{e.target.classList.add('in');shown++;box.style.setProperty('--p',shown/items.length);}
        });
      },{threshold:0.25});
      (row?[box]:items).forEach(function(t){io.observe(t);});
    });
  });
})();
