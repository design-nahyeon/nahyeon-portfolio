(function(){
  var host=document.getElementById('wcHost'),tpl=document.getElementById('wcTpl');if(!host||!tpl)return;
  var R=host.attachShadow({mode:'open'});R.appendChild(tpl.content.cloneNode(true));
  (function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  R.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var hero=R.getElementById('hero'),hs=R.getElementById('hs'),pbox=R.getElementById('pbox'),phi=R.getElementById('phi');
  function fit(){
    var w=hero.clientWidth;
    if(innerWidth>900){hs.style.transform='scale('+(w/1920)+')';hero.style.height=(1102*w/1920)+'px';pbox.style.height='';phi.style.transform=''}
    else{hs.style.transform='none';hero.style.height='';var k=pbox.clientWidth/1100;phi.style.transform='scale('+k+')';pbox.style.height=(1110*k)+'px'}
  }
  fit();addEventListener('resize',fit);addEventListener('hashchange',function(){setTimeout(fit,60)});
  R.querySelectorAll('.tog').forEach(function(t){
    var show=R.querySelector('.show[data-s="'+t.dataset.t+'"]');
    t.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(){
        t.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
        show.querySelectorAll('.set').forEach(function(s){s.classList.toggle('off',s.dataset.v!==b.dataset.v)});
      });
    });
  });
  })();

  (function(){
  var touch=matchMedia('(hover:none)').matches;
  var wraps=[].slice.call(R.querySelectorAll('.s1wrap'));
  /* solution stages: 1080 x 656 px canvas (Figma willchair_detail_new), scaled only to the column width
     (80% on desktop, same as the rest of the site), so both solutions always show their screens at the same size */
  function fit(){
    wraps.forEach(function(wrap){
      var st=wrap.querySelector('.s1st');
      if(innerWidth<=900){ st.style.transform=''; st.style.marginBottom=''; wrap.parentNode.style.removeProperty('--k'); return; }
      var k=wrap.clientWidth?Math.min(1,wrap.clientWidth/1080):1;
      st.style.transform='scale('+k+')'; st.style.marginBottom=(656*(k-1))+'px'; wrap.parentNode.style.setProperty('--k',k);
    });
  }
  fit(); addEventListener('resize',fit); addEventListener('load',fit); addEventListener('hashchange',function(){setTimeout(fit,60)});
  wraps.forEach(function(wrap){
    var st=wrap.querySelector('.s1st'), tip=wrap.querySelector('.s1tip'), cur=null;
    function show(h){
      if(cur) cur.classList.remove('on');
      cur=h; h.classList.add('on');
      tip.innerHTML='<b>'+h.getAttribute('data-i')+'</b><span>'+h.getAttribute('data-tx')+'</span>';
      tip.classList.add('on'); tip.setAttribute('aria-hidden','false');
      st.setAttribute('data-act',h.closest('.s1p').classList.contains('h')?'h':'r');
      var sr=wrap.getBoundingClientRect(), r=h.getBoundingClientRect();
      var tw=tip.offsetWidth, th=tip.offsetHeight;
      var left=Math.max(0,Math.min(r.left-sr.left+r.width/2-tw/2,sr.width-tw));
      var top=r.top-sr.top-th-12;
      if(top<0) top=r.bottom-sr.top+12;
      tip.style.left=left+'px'; tip.style.top=top+'px';
    }
    function hide(){
      if(cur) cur.classList.remove('on'); cur=null;
      tip.classList.remove('on'); tip.setAttribute('aria-hidden','true');
      st.removeAttribute('data-act');
    }
    st.querySelectorAll('.hs').forEach(function(h){
      h.addEventListener('mouseenter',function(){ if(!touch) show(h); });
      h.addEventListener('mouseleave',function(){ if(!touch) hide(); });
      h.addEventListener('focus',function(){ if(!touch) show(h); });
      h.addEventListener('blur',function(){ if(!touch) hide(); });
      h.addEventListener('click',function(e){ e.stopPropagation(); if(touch){ cur===h?hide():show(h); } });
    });
    document.addEventListener('click',function(){ if(touch) hide(); });
  });
  })();

  /* ---- index rail (same behaviour as TVING): click to scroll, highlight the section in view ---- */
  (function(){
    var links=[].slice.call(R.querySelectorAll('#rail a'));
    var secs=links.map(function(a){return R.getElementById(a.getAttribute('data-t'))});
    var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();var s=secs[i];if(!s)return;(s.querySelector('.pill,.bq,.stg-l')||s).scrollIntoView({behavior:still?'auto':'smooth',block:'start'})})});
    function spy(){if(location.hash!=='#willchair')return;var y=innerHeight*.35,idx=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=y)idx=i});links.forEach(function(a,i){a.classList.toggle('on',i===idx)})}
    addEventListener('scroll',spy,{passive:true});addEventListener('hashchange',function(){setTimeout(spy,60)});spy();
  })();
})();
