// ===== Fullgent Energy — shared site script =====
// Mobile nav toggle
(function(){
  var toggle = document.getElementById('menuToggle');
  var links = document.getElementById('nav-links');
  if(!toggle || !links) return;
  toggle.addEventListener('click', function(){
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ links.classList.remove('open'); });
  });
})();

// Scroll-reveal animation via IntersectionObserver
(function(){
  var items = document.querySelectorAll('.reveal');
  if(!items.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion){
    items.forEach(function(el){ el.classList.add('visible'); });
    return;
  }

  // stagger items that share a parent container
  var counters = new WeakMap();
  items.forEach(function(el){
    var parent = el.parentElement;
    var n = counters.get(parent) || 0;
    el.style.setProperty('--reveal-delay', (n * 0.08) + 's');
    counters.set(parent, n + 1);
  });

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function(el){ io.observe(el); });
})();
