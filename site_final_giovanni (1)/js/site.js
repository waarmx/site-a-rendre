// Active link highlight + smooth scroll for anchors
(function(){
  const links = document.querySelectorAll('.toc a');
  const file = location.pathname.split('/').pop();
  links.forEach(a=>{ if(a.getAttribute('href') && a.getAttribute('href').endsWith(file)) a.classList.add('active'); });
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href');
      const el = document.querySelector(id);
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
    });
  });
})();