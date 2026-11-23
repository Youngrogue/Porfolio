(function(){
  'use strict';
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var legacy={about:'about.html',experience:'experience.html',skills:'skills.html',passions:'projects.html',sora:'about.html#sora',footprint:'experience.html#footprint'};
  if(document.body.dataset.page==='home'&&legacy[location.hash.slice(1)]){
    location.replace(legacy[location.hash.slice(1)]);return;
  }
  var nav=document.getElementById('nav');
  var toTop=document.getElementById('toTop');
  function scrollState(){var y=window.scrollY;nav.classList.toggle('scrolled',y>30);toTop.classList.toggle('show',y>600);}
  window.addEventListener('scroll',scrollState,{passive:true});scrollState();
  toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});});

  var btn=document.getElementById('menuBtn');
  var links=document.getElementById('navLinks');
  function setMenu(open){btn.classList.toggle('open',open);links.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false');}
  btn.addEventListener('click',function(){setMenu(btn.getAttribute('aria-expanded')!=='true');});
  links.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){setMenu(false);btn.focus();}});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))setMenu(false);});

  if('IntersectionObserver' in window&&!reduced){
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:0.08});
    document.querySelectorAll('.reveal').forEach(function(el){observer.observe(el);});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('visible');});}

  var pWrap=document.getElementById('particles');
  if(pWrap&&!reduced){
    var count=window.innerWidth<700?12:24;
    for(var i=0;i<count;i++){
      var p=document.createElement('div');p.className='particle';var size=Math.random()*5+2;
      p.style.width=size+'px';p.style.height=size+'px';p.style.left=Math.random()*100+'vw';p.style.top=(60+Math.random()*50)+'vh';
      p.style.setProperty('--po',(Math.random()*0.35+0.2).toFixed(2));p.style.setProperty('--drift',(Math.random()*80-40).toFixed(0)+'px');
      p.style.animationDuration=(Math.random()*22+16)+'s';p.style.animationDelay=(-Math.random()*30)+'s';pWrap.appendChild(p);
    }
  }
  var films=document.querySelectorAll('[data-project-player] video');
  document.querySelectorAll('[data-project-player]').forEach(function(player){
    var video=player.querySelector('video');
    var play=player.querySelector('.media-play');
    var caption=player.querySelector('.media-caption');
    var error=player.querySelector('.media-error');
    var choices=player.querySelectorAll('.film-choice');
    function showError(){error.hidden=false;play.hidden=false;}
    play.addEventListener('click',function(){
      error.hidden=true;
      if(video.error)video.load();
      var attempt=video.play();
      if(attempt&&attempt.catch)attempt.catch(showError);
    });
    video.addEventListener('play',function(){
      play.hidden=true;error.hidden=true;
      films.forEach(function(other){if(other!==video)other.pause();});
    });
    video.addEventListener('ended',function(){play.hidden=false;});
    video.addEventListener('error',showError);
    choices.forEach(function(choice){choice.addEventListener('click',function(){
      video.pause();
      video.querySelectorAll('track').forEach(function(track){track.remove();});
      video.src=choice.dataset.src;
      video.poster=choice.dataset.poster;
      video.setAttribute('aria-label',choice.dataset.title);
      if(choice.dataset.track){
        var track=document.createElement('track');track.kind='captions';track.src=choice.dataset.track;track.srclang='en';track.label='English';video.appendChild(track);
      }
      caption.textContent=choice.dataset.caption;
      play.setAttribute('aria-label','Play '+choice.dataset.title);
      choices.forEach(function(button){button.setAttribute('aria-pressed',button===choice?'true':'false');});
      error.hidden=true;play.hidden=false;video.load();
    });});
  });
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
    var target=document.getElementById(a.getAttribute('href').slice(1));if(!target)return;
    e.preventDefault();target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
    if(target.id==='main')target.setAttribute('tabindex','-1');
    if(target.id==='main')target.focus({preventScroll:true});
    history.replaceState(null,'',a.getAttribute('href'));
  });});
})();
