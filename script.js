(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasIO='IntersectionObserver' in window;

// Mobile menu
var burger=document.getElementById('burger'),links=document.getElementById('navLinks');
function closeMenu(){links.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');}
if(burger&&links){
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');});
  links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();burger.focus();}});
}

// Nav shadow once the page has scrolled (observer, no scroll listener)
var nav=document.getElementById('nav'),sentinel=document.getElementById('top-sentinel');
if(nav&&sentinel&&hasIO){
  new IntersectionObserver(function(e){nav.classList.toggle('scrolled',!e[0].isIntersecting);}).observe(sentinel);
}

// Hero crossfade with pause / play
var slides=document.querySelectorAll('#heroSlides img'),dots=document.querySelectorAll('#dots span'),toggle=document.getElementById('slideToggle'),cur=0,timer=null,paused=false;
function show(n){
  slides[cur].classList.remove('active');if(dots[cur])dots[cur].classList.remove('on');
  cur=n;
  slides[cur].classList.add('active');if(dots[cur])dots[cur].classList.add('on');
}
function start(){stop();timer=setInterval(function(){show((cur+1)%slides.length);},6000);}
function stop(){if(timer){clearInterval(timer);timer=null;}}
function setPaused(p){
  paused=p;
  if(toggle){toggle.setAttribute('aria-pressed',p);toggle.setAttribute('aria-label',p?'Play slideshow':'Pause slideshow');}
  if(p)stop();else start();
}
if(slides.length>1){
  if(reduce)setPaused(true);else start();
  if(toggle)toggle.addEventListener('click',function(){setPaused(!paused);});
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(!paused)start();});
}else if(toggle){toggle.hidden=true;}

// Highlight the current section in the page menu and the top nav
var spyLinks=[].slice.call(document.querySelectorAll('.toc a, .nav-links a'));
function setCurrent(id){
  spyLinks.forEach(function(a){if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
}
if(hasIO&&spyLinks.length){
  var ids=['home'];
  spyLinks.forEach(function(a){var id=a.getAttribute('href').slice(1);if(ids.indexOf(id)<0)ids.push(id);});
  var spy=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting)setCurrent(en.target.id);});
  },{rootMargin:'-30% 0px -65% 0px'});
  ids.forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el);});
}

// Gentle reveals
var pops=document.querySelectorAll('.pop');
if(hasIO&&!reduce){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(!en.isIntersecting)return;en.target.classList.add('in');io.unobserve(en.target);});
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  pops.forEach(function(p){io.observe(p);});
}else{
  pops.forEach(function(p){p.classList.add('in');});
}

// Gmail compose links and email text (address built here, never written in the HTML)
var addr='mail'+'@'+'ableacupuncture.co.nz';
document.querySelectorAll('a[data-gmail]').forEach(function(a){
  var to=a.getAttribute('data-user')+'@'+a.getAttribute('data-domain');
  a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+(a.getAttribute('data-su')||'')+'&body='+(a.getAttribute('data-body')||'');
  a.target='_blank';a.rel='noopener';
});
document.querySelectorAll('[data-email-text]').forEach(function(el){el.textContent=addr;});

var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
