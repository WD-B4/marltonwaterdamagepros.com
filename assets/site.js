(function(){
  var d=document,h=d.documentElement,t=d.querySelector('.nav-toggle'),dr=d.getElementById('mob-drawer'),ov=d.getElementById('mob-overlay'),cl=d.querySelector('.mob-close');
  if(!t||!dr||!ov)return;
  function open(){dr.classList.add('open');ov.classList.add('open');h.classList.add('nav-open');t.setAttribute('aria-expanded','true');}
  function close(){dr.classList.remove('open');ov.classList.remove('open');h.classList.remove('nav-open');t.setAttribute('aria-expanded','false');}
  t.addEventListener('click',open);ov.addEventListener('click',close);if(cl)cl.addEventListener('click',close);
  d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  dr.addEventListener('click',function(e){if(e.target.closest('a'))close();});
  window.addEventListener('resize',function(){if(window.innerWidth>1020)close();});
})();
