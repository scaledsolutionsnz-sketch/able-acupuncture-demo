(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
var burger=document.getElementById('burger'),links=document.getElementById('navLinks');
if(burger&&links){
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');});
  links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&links.classList.contains('open')){links.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');burger.focus();}});
}

// Nav shadow on scroll
var nav=document.getElementById('nav');
function onScroll(){if(nav)nav.classList.toggle('scrolled',window.scrollY>10);}
addEventListener('scroll',onScroll,{passive:true});onScroll();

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

// Count-up stats
function countUp(el){
  var end=parseFloat(el.getAttribute('data-count')),dec=+(el.getAttribute('data-decimals')||0),suf=el.getAttribute('data-suffix')||'';
  if(reduce){el.textContent=end.toFixed(dec)+suf;return;}
  var t0=null,dur=1400;
  function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}

// Pop-in reveals
var pops=document.querySelectorAll('.pop');
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add('in');
      en.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(en.target);
    });
  },{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  pops.forEach(function(p){io.observe(p);});
}else{
  pops.forEach(function(p){p.classList.add('in');});
  document.querySelectorAll('[data-count]').forEach(countUp);
}

// Gentle lift + tilt on cards (mouse only)
if(!reduce&&window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  document.querySelectorAll('.tilt').forEach(function(card){
    card.addEventListener('pointermove',function(e){
      var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform='perspective(900px) translateY(-6px) rotateX('+(-y*5)+'deg) rotateY('+(x*5)+'deg)';
    });
    card.addEventListener('pointerleave',function(){card.style.transform='';});
  });
}

// Gmail compose links (address built here, never written in the HTML)
document.querySelectorAll('a[data-gmail]').forEach(function(a){
  var to=a.getAttribute('data-user')+'@'+a.getAttribute('data-domain');
  a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+(a.getAttribute('data-su')||'')+'&body='+(a.getAttribute('data-body')||'');
  a.target='_blank';a.rel='noopener';
});
var et=document.getElementById('emailText');if(et)et.textContent='mail'+'@'+'ableacupuncture.co.nz';

var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
