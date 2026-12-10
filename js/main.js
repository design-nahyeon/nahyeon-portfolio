(function(){
  var views=['poppin','tving','willchair'];
  /* 윌체어: 준비 중 안내 */
  (function(){
    var st=document.createElement('style');
    st.textContent='.soon-toast{position:fixed;left:50%;bottom:3rem;transform:translate(-50%,.75rem);background:rgba(29,29,31,.94);color:#fff;font-size:.875rem;font-weight:600;letter-spacing:-.01em;padding:.8125rem 1.375rem;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:9999;white-space:nowrap;max-width:calc(100vw - 2rem)}.soon-toast.on{opacity:1;transform:translate(-50%,0)}';
    document.head.appendChild(st);
    var t=document.createElement('div');t.className='soon-toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.textContent='이 프로젝트는 아직 준비 중입니다';document.body.appendChild(t);
    var tm=null;
    document.addEventListener('click',function(e){
      var a=null,p=e.composedPath?e.composedPath():[e.target];
      for(var i=0;i<p.length;i++){var n=p[i];if(n&&n.tagName==='A'&&n.getAttribute('href')==='#willchair'){a=n;break}}
      if(!a)return;
      e.preventDefault();e.stopPropagation();
      t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},2200);
    },true);
  })();
  var home=document.getElementById('home');
  var bar=document.getElementById('progress');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* build TOC for each case */
  document.querySelectorAll('.case').forEach(function(c){
    var toc=c.querySelector('.toc');if(!toc)return;var secs=c.querySelectorAll('.sec');
    secs.forEach(function(s,i){
      var b=document.createElement('button');b.type='button';
      var n=String(i+1).padStart(2,'0');
      b.innerHTML='<span>'+n+'</span><span>'+s.getAttribute('data-label')+'</span>';
      b.addEventListener('click',function(){s.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})});
      toc.appendChild(b);
    });
  });

  var cur=null;
  function route(){
    var h=(location.hash||'').replace('#','');
    var id=views.indexOf(h)>-1?h:null;
    home.hidden=!!id;
    views.forEach(function(v){document.getElementById(v).hidden=(v!==id)});
    bar.hidden=!id;cur=id;document.body.classList.toggle('is-home',!id);document.documentElement.classList.toggle('pp-on',id==='poppin');document.documentElement.classList.toggle('tv-on',id==='tving');
    document.querySelectorAll('.fd .fb').forEach(function(f){if(typeof shape==='function')shape(f)});
    if(h==='home'||h===''||id){window.scrollTo(0,0)}
    spy();
  }
  window.addEventListener('hashchange',route);

  /* nav scroll targets on home */
  document.querySelectorAll('[data-go]').forEach(function(a){
    a.addEventListener('click',function(e){
      var t=a.getAttribute('data-go');
      if(!cur){e.preventDefault();var el=document.getElementById(t);if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
      else{setTimeout(function(){var el=document.getElementById(t);if(el)el.scrollIntoView({block:'start'})},30)}
    });
  });

  /* scroll spy + progress */
  var ticking=false;
  function spy(){
    ticking=false;
    if(!cur)return;
    var c=document.getElementById(cur);
    var secs=c.querySelectorAll('.sec'),btns=c.querySelectorAll('.toc button');
    var idx=0;
    secs.forEach(function(s,i){if(s.getBoundingClientRect().top<window.innerHeight*0.38)idx=i});
    btns.forEach(function(b,i){b.setAttribute('aria-current',i===idx?'true':'false')});
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0)+')';
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(spy)}},{passive:true});
  window.addEventListener('resize',spy);

  /* folder shapes */
  document.querySelectorAll('.fd').forEach(function(fd){
    var fb=document.createElement('div');fb.className='fb';
    while(fd.firstChild)fb.appendChild(fd.firstChild);
    var t=document.createElement('span');t.className='tabtxt';t.innerHTML='<i></i>'+fd.getAttribute('data-tab');
    fb.appendChild(t);fd.appendChild(fb);
  });
  function shape(fb){
    var fd=fb.parentNode,cs=getComputedStyle(fd);
    /* sizes are in rem (see css/style.css): convert custom-property strings like "7.5rem" to px */
    var fs=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,s=fs/16;
    function len(name,def){var v=cs.getPropertyValue(name).trim(),n=parseFloat(v);if(isNaN(n))return def*s;return /rem$/.test(v)?n*fs:n;}
    var tw=len('--tabW',120),th=len('--tabH',46),rb=len('--rb',30);
    var w=fb.offsetWidth,h=fb.offsetHeight;if(!w||!h)return;
    var rt=15*s,rc=16*s;
    var d='M0 '+rt+' A'+rt+' '+rt+' 0 0 1 '+rt+' 0 L'+(tw-rt)+' 0 A'+rt+' '+rt+' 0 0 1 '+tw+' '+rt+
      ' L'+tw+' '+(th-rc)+' A'+rc+' '+rc+' 0 0 0 '+(tw+rc)+' '+th+' L'+(w-rb)+' '+th+
      ' A'+rb+' '+rb+' 0 0 1 '+w+' '+(th+rb)+' L'+w+' '+(h-rb)+' A'+rb+' '+rb+' 0 0 1 '+(w-rb)+' '+h+
      ' L'+rb+' '+h+' A'+rb+' '+rb+' 0 0 1 0 '+(h-rb)+' Z';
    fb.style.clipPath="path('"+d+"')";fb.style.webkitClipPath="path('"+d+"')";
  }
  var fbs=document.querySelectorAll('.fd .fb');
  if(window.ResizeObserver){var ro=new ResizeObserver(function(es){es.forEach(function(e){shape(e.target)})});fbs.forEach(function(f){ro.observe(f)})}
  fbs.forEach(shape);
  window.addEventListener('load',function(){fbs.forEach(shape)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fbs.forEach(shape)});

  /* file filter */
  var chips=document.querySelectorAll('.chip'),files=document.querySelectorAll('.gfile');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-f');
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    files.forEach(function(card){
      var ks=(card.getAttribute('data-k')||'').split(' ');
      card.classList.toggle('off',f!=='all'&&ks.indexOf(f)<0);
    });
  })});

  /* copy email */
  var cb=document.getElementById('copy'),mail=document.getElementById('mail');
  cb.addEventListener('click',function(){
    var t=mail.textContent;
    function done(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy email'},1600)}
    function fallback(){var r=document.createRange();r.selectNodeContents(mail);var s=getSelection();s.removeAllRanges();s.addRange(r);cb.textContent='Selected'}
    try{navigator.clipboard.writeText(t).then(done,fallback)}catch(e){fallback()}
  });

  /* popcorn prototype (placeholder asset) */
  var cup=document.getElementById('cup');
  var NS='http://www.w3.org/2000/svg';
  cup.innerHTML='<defs>'+
    '<radialGradient id="kg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFF6D2"/><stop offset=".6" stop-color="#F6DC8E"/><stop offset="1" stop-color="#D9AE52"/></radialGradient>'+
    '<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>'+
    '<clipPath id="cc"><path d="M46 70L154 70L140 232L60 232Z"/></clipPath></defs>'+
    '<ellipse cx="100" cy="252" rx="52" ry="8" fill="#000" opacity=".35"/>'+
    '<g id="ks" clip-path="url(#cc)"></g><g id="top"></g>'+
    '<path d="M46 70L154 70L140 232L60 232Z" fill="url(#gl)" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>'+
    '<path d="M58 222L142 222L140 240L60 240Z" fill="#C01F3F"/>'+
    '<path d="M44 70Q100 78 156 70" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>';
  function seed(n){var s=n;return function(){s=(s*9301+49297)%233280;return s/233280}}
  var rnd=seed(7),ks=cup.querySelector('#ks'),tp=cup.querySelector('#top');
  var groups=[[],[],[]];
  function addK(parent,x,y,r,g){
    var c=document.createElementNS(NS,'circle');
    c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',r);c.setAttribute('fill','url(#kg)');
    c.setAttribute('class','kn');c.style.transitionDelay=(Math.random()*.18)+'s';
    parent.appendChild(c);groups[g].push(c);
  }
  /* rows from bottom to top, level 1: y 200-228, level 2: y 150-198, level 3: y 78-148 + mound */
  function fill(yFrom,yTo,g,step){
    for(var y=yFrom;y>=yTo;y-=step){
      var t=(y-70)/162;
      var w=54-(1-t)*14; /* width follows the cup taper */
      var left=100-w+8,right=100+w-8;
      for(var x=left;x<=right;x+=15){addK(ks,x+(rnd()-.5)*7,y+(rnd()-.5)*5,9+rnd()*3,g)}
    }
  }
  fill(226,202,0,13);fill(196,150,1,13);fill(146,80,2,13);
  [[60,66,12],[82,58,13],[104,54,13],[126,58,13],[144,66,12],[92,44,11],[116,46,11],[72,50,10],[136,50,10]].forEach(function(p){addK(tp,p[0],p[1],p[2],2)});

  var lvl=0,cta=document.getElementById('cta'),badge=document.getElementById('badge'),
      tt=document.getElementById('tt'),tpEl=document.getElementById('tp'),dots=document.getElementById('dots').children,
      again=document.getElementById('again'),done=false;
  function render(){
    groups.forEach(function(g,i){g.forEach(function(c){c.classList.toggle('on',i<lvl)})});
    for(var i=0;i<3;i++)dots[i].classList.toggle('on',i<lvl);
    if(done){
      badge.textContent='팝콘 준비 완료';badge.classList.add('done');
      tt.innerHTML='파친코 공개 2일 전,<br>4,231명이 팝콘을 준비했어요.';
      tpEl.textContent='‘파친코’ 공개일에 만나요 🍿';
      cta.textContent='알림 신청 완료';cta.disabled=true;again.hidden=false;return;
    }
    again.hidden=true;cta.disabled=false;badge.classList.toggle('done',lvl>=3);
    if(lvl<3){
      badge.textContent='팝콘 준비 중';
      tt.innerHTML=lvl===0?'팝콘을 채워<br>기대감을 표현해보세요':'조금만 더!<br>팝콘이 차오르고 있어요';
      tpEl.textContent=lvl===0?'팝콘을 3번 채우면 팝콘이 준비돼요.':'팝콘을 '+(3-lvl)+'번 더 채우면 준비돼요.';
      cta.textContent='팝콘 채우기 ('+lvl+'/3)';
    }else{
      badge.textContent='팝콘 준비 완료';
      tt.innerHTML='팝콘이 준비됐어요!<br>콘텐츠가 공개되면 알려드릴까요?';
      tpEl.textContent='가장 먼저 알려드릴게요.';
      cta.textContent='가장 먼저 알림 받기';
    }
  }
  cta.addEventListener('click',function(){
    if(lvl<3){lvl++}else{done=true}
    render();
  });
  again.addEventListener('click',function(){lvl=0;done=false;render()});
  render();

  route();
})();
      /* constellation timeline (from Figma) */
  (function(){
    var sky=document.getElementById('sky');if(!sky)return;
    var cv=sky.querySelector('canvas'),cx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var DW=1239,DH=655;
    /* sx,sy = star center, x,y,w,h = card rect (design px) */
    var C=[
      {y:'2009',e:'🎨',t:'I liked drawing',sx:91.5,sy:233,x:45,yy:236,w:200,h:80},
      {y:'Vision',e:'',t:'I keep studying data and AI to make\ndesigns that are persuasive and efficient',sx:1114,sy:420,x:817,yy:376,w:426,h:102},
      {y:'2020',e:'✏️',t:'I ran a beauty blog',sx:243.5,sy:342,x:89,yy:359,w:237,h:80},
      {y:'2021',e:'💄',t:'I started at Sungshin W. University,\nmajoring in Beauty Industry',sx:391,sy:378.5,x:345,yy:353,w:394,h:102},
      {y:'2022',e:'💻',t:'I began a double major in\nService Design Engineering',sx:484,sy:186,x:323,yy:161,w:302,h:102},
      {y:'2025',e:'🖼️',t:'I picked up a new hobby:\nvisiting art exhibitions',sx:596,sy:505,x:422,yy:476,w:292,h:102},
      {y:'2025',e:'📱',t:'I designed and launched POPPIN,\na mobile app',sx:684,sy:130,x:503,yy:52,w:348,h:102},
      {y:'2025',e:'🏆',t:'I entered several competitions\nwith my teammates and won awards',sx:1013,sy:187,x:887,yy:126,w:348,h:102},
      {y:'2025',e:'🎈',t:'I planned and ran events\nwith the student council,\nworking with many different people',sx:729.5,sy:378.5+(729.5-391)*(420-378.5)/(1114-391),x:620,yy:266,w:361,h:124},
      {y:'2026',e:'🎸',t:'I went to see a band I like live',sx:828.5,sy:561,x:786,yy:526,w:357,h:80}
    ];
    var DECO=[[313.5,114],[1147.5,102],[179.5,522],[931.5,282],[1025.5,573]];
    /* connections by card index: 2009-2020, 2020-2021, 2021-Vision(via deco), 2021-2022, 2022-2025p, 2025p-comp, comp-Vision, 2021-art, art-band */
    var L=[[0,2],[2,3],[3,1],[3,4],[4,6],[6,7],[7,1],[3,5],[5,9]];
    var inner=document.createElement('div');inner.className='sky-in';sky.appendChild(inner);
    var cards=C.map(function(c,i){
      var d=document.createElement('div');d.className='sky-card';d.style.cssText='left:'+c.x+'px;top:'+c.yy+'px';d.style.order=(c.y==='Vision'?1000000:(+c.y)*100+i);
      d.innerHTML='<small>'+c.y+'</small><p>'+(c.e?'<i>'+c.e+'</i>':'')+c.t.replace(/\n/g,' <br>')+'</p>';
            inner.appendChild(d);return d});
    var bg=[],W=0,H=0,dpr=1,hov=-1,sc=1,stack=false;
    function size(){
      W=sky.clientWidth;stack=W<720;sky.classList.toggle('stack',stack);
      sc=stack?1:W/DW;H=stack?sky.clientHeight:W*DH/DW;
      if(!stack){sky.style.height=H+'px';inner.style.transform='scale('+sc+')'}else{sky.style.height='';inner.style.transform=''}
      dpr=Math.min(devicePixelRatio||1,2);
      var h2=sky.clientHeight;cv.width=W*dpr;cv.height=h2*dpr;cx.setTransform(dpr,0,0,dpr,0,0);H=h2;
      if(!bg.length)for(var i=0;i<230;i++)bg.push({x:Math.random(),y:Math.random(),r:Math.random()*1.0+.25,p:Math.random()*6.28,s:.5+Math.random()*1.7,a:.35+Math.random()*.5});
    }
    function P(x,y){return [x*sc,y*sc]}
    function spark(x,y,r,fill){var k=.16*r;cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x+k,y-k,x+r,y);cx.quadraticCurveTo(x+k,y+k,x,y+r);cx.quadraticCurveTo(x-k,y+k,x-r,y);cx.quadraticCurveTo(x-k,y-k,x,y-r);cx.closePath();cx.fillStyle=fill;cx.fill()}
    function draw(ts){
      var t=reduce?0:ts/1000;cx.clearRect(0,0,W,H);
      bg.forEach(function(b){cx.globalAlpha=b.a*(.4+.6*Math.abs(Math.sin(t*b.s+b.p)));cx.fillStyle='#E5E7EB';cx.beginPath();cx.arc(b.x*W,b.y*H,b.r,0,6.283);cx.fill()});
      cx.globalAlpha=1;
      if(!stack){
        cx.lineWidth=1;cx.setLineDash([4,4]);
        L.forEach(function(l){var a=C[l[0]],b=C[l[1]],pa=P(a.sx,a.sy),pb=P(b.sx,b.sy),on=hov===l[0]||hov===l[1];
          cx.strokeStyle='rgba(255,255,255,'+(on?.4:.2)+')';cx.beginPath();cx.moveTo(pa[0],pa[1]);cx.lineTo(pb[0],pb[1]);cx.stroke()});
        cx.setLineDash([]);
        var all=DECO.map(function(d){return {x:d[0],y:d[1],r:5,on:false}}).concat(C.map(function(c,i){return {x:c.sx,y:c.sy,r:6.5,on:hov===i}}));
        all.forEach(function(s,i){var p=P(s.x,s.y),tw=reduce?1:.88+.12*Math.sin(t*2.2+i*1.9),r=s.r*(s.on?1.5:1)*tw*Math.max(sc,.6);
          cx.save();cx.shadowColor='rgba(156,163,175,'+(s.on?.95:.6)+')';cx.shadowBlur=s.on?22:12;spark(p[0],p[1],r*1.15,'#6B7280');cx.restore();
          spark(p[0],p[1],r,'#E5E7EB');spark(p[0],p[1],r*.5,'#fff')});
      }
      if(!reduce)requestAnimationFrame(draw);
    }
    function place(i){var c=cards[i],d=C[i],w=c.offsetWidth,h=c.offsetHeight,g=18;var l=d.sx+g;if(l+w>DW-10)l=d.sx-g-w;var t=Math.max(10,Math.min(d.sy-h/2,DH-h-10));c.style.left=l+'px';c.style.top=t+'px'}
    function hl(i){hov=i;if(i>=0&&!stack)place(i);cards.forEach(function(c,k){c.classList.toggle('on',k===i)});if(reduce)draw(0)}
    sky.addEventListener('mousemove',function(e){if(stack)return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc;
      var best=-1,bd=26;C.forEach(function(c,i){var d=Math.hypot(c.sx-x,c.sy-y);if(d<bd){bd=d;best=i}});if(best!==hov)hl(best)});
    sky.addEventListener('mouseleave',function(){hl(-1)});
    sky.addEventListener('click',function(e){if(stack)return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc,best=-1,bd=30;C.forEach(function(c,i){var d=Math.hypot(c.sx-x,c.sy-y);if(d<bd){bd=d;best=i}});hl(best===hov?-1:best)});
    window.addEventListener('resize',size);window.addEventListener('hashchange',function(){setTimeout(size,60)});window.addEventListener('load',function(){setTimeout(size,200)});if(window.ResizeObserver&&sky.parentElement)new ResizeObserver(function(){if(sky.parentElement.clientWidth&&Math.abs(sky.parentElement.clientWidth-W)>1)size()}).observe(sky.parentElement);
    size();requestAnimationFrame(draw);
  })();
  /* sliding filter + claim gradient */
  (function(){
    var seg=document.querySelector('.seg');if(!seg)return;var th=seg.querySelector('.thumb');
    function mv(){var c=seg.querySelector('.chip[aria-pressed="true"]');if(!c||!c.offsetWidth)return;th.style.width=c.offsetWidth+'px';th.style.transform='translateX('+c.offsetLeft+'px)'}
    seg.addEventListener('click',function(){setTimeout(mv,0)});
    window.addEventListener('resize',mv);window.addEventListener('hashchange',function(){setTimeout(mv,50)});
    mv();window.addEventListener('load',mv);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mv);
    var cl=document.querySelector('.h-claim'),g=cl&&cl.querySelector('.grad');
    function gr(){if(!g||!cl.offsetWidth)return;g.style.backgroundSize=cl.offsetWidth+'px 100%';g.style.backgroundPosition=(-(g.offsetLeft))+'px 0'}
    gr();window.addEventListener('resize',gr);window.addEventListener('load',gr);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(gr);
  })();

  /* POPPIN: transparent bar over hero */
  (function(){
    var bar=document.querySelector('.bar');if(!bar)return;
    function u(){if(location.hash!=='#poppin'){bar.classList.remove('over');return}bar.classList.toggle('over',window.scrollY<window.innerWidth/1920*934-70*(parseFloat(getComputedStyle(document.documentElement).fontSize)/16||1))}
    window.addEventListener('scroll',u,{passive:true});window.addEventListener('hashchange',function(){setTimeout(u,60)});window.addEventListener('resize',u);u();
  })();

  /* scroll reveal: sections float up one by one */
  (function(){
    if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
    function arm(){
      document.querySelectorAll('article .sec, article .tl figure, article .pager, .case .sec').forEach(function(el,i){
        if(el.dataset.rv)return;el.dataset.rv=1;
        var r=el.getBoundingClientRect();
        if(r.height&&r.top<innerHeight*.9&&r.bottom>0&&scrollY<50&&el.closest('.sec')&&0)return;
        el.classList.add('rv');
        if(el.matches('.tl figure'))el.style.setProperty('--d',(Array.prototype.indexOf.call(el.parentNode.children,el)*.12)+'s');
        io.observe(el);
      });
    }
    arm();window.addEventListener('hashchange',function(){setTimeout(arm,50)});
  })();

  /* theme toggle */
  (function(){
    var r=document.documentElement,b=document.getElementById('themeTg'),mq=matchMedia('(prefers-color-scheme:dark)');
    function eff(){var t=r.getAttribute('data-theme');return t||(mq.matches?'dark':'light')}
    function sync(){var e=eff();r.setAttribute('data-eff',e);b.setAttribute('aria-label',e==='dark'?'라이트 모드로 전환':'다크 모드로 전환')}
    try{var sv=localStorage.getItem('theme');if(sv==='light'||sv==='dark')r.setAttribute('data-theme',sv)}catch(e){}
    b.addEventListener('click',function(){
      var n=eff()==='dark'?'light':'dark';
      function apply(){r.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}sync()}
      var rc=b.getBoundingClientRect(),x=rc.left+rc.width/2,y=rc.top+rc.height/2,
          R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){apply();return}
      var glow=document.createElement('div');
      glow.className='theme-glow';
      glow.style.cssText='left:'+x+'px;top:'+y+'px;width:'+(R*2)+'px;height:'+(R*2)+'px;background:radial-gradient(circle,transparent 90%,'+(n==='light'?'rgba(255,244,214,.75)':'rgba(110,120,255,.45)')+' 97%,transparent 100%)';
      document.body.appendChild(glow);
      var t=document.startViewTransition(apply);
      t.ready.then(function(){
        var o={duration:900,easing:'cubic-bezier(.4,0,.2,1)'};
        document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},Object.assign({pseudoElement:'::view-transition-new(root)'},o));
        glow.animate({transform:['translate(-50%,-50%) scale(0)','translate(-50%,-50%) scale(1)'],opacity:[1,1,0]},o);
      }).catch(function(){});
      t.finished.finally(function(){glow.remove()});
    });
    if(mq.addEventListener)mq.addEventListener('change',sync);
    sync();
  })();

  /* donut fill: counter-clockwise from 12 o clock, replays on re-enter */
  (function(){
    var ds=document.querySelectorAll('.donut');if(!ds.length)return;
    var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function set(d,on){
      var v=parseFloat(d.dataset.v),fg=d.querySelector('.fg'),t=d.querySelector('.dv');
      if(d._raf)cancelAnimationFrame(d._raf);
      fg.style.strokeDashoffset=on?(100-v):100;
      var tx=t.firstChild;
      if(!on||rm){tx.nodeValue=on||rm?v.toFixed(1):'0.0';return}
      var t0=null;(function f(ts){if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/1600),e=1-Math.pow(1-k,3);tx.nodeValue=(v*e).toFixed(1);if(k<1)d._raf=requestAnimationFrame(f)})(performance.now?performance.now():0);
    }
    ds.forEach(function(d){d.querySelector('.fg').style.strokeDashoffset=100;d.querySelector('.dv').firstChild.nodeValue='0.0'});
    if(!('IntersectionObserver' in window)){ds.forEach(function(d){set(d,true)});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      var d=e.target,i=Array.prototype.indexOf.call(d.closest('.stats').children,d.closest('.stat'));
      clearTimeout(d._to);
      if(e.isIntersecting){d._to=setTimeout(function(){set(d,true)},250+i*150)}else{set(d,false)}
    })},{threshold:.4});
    ds.forEach(function(d){io.observe(d)});
  })();

  /* POPPIN prototype: scale the 386x812 app to the phone screen */
  (function(){
    var box=document.getElementById('phScreen'),fr=document.getElementById('phFrame'),rs=document.getElementById('phReset');if(!box||!fr)return;
    function fit(){var w=box.clientWidth;if(!w)return;var k=w/386;fr.style.transform='scale('+k+')';fr.style.height=(box.clientHeight/k)+'px'}
    if(window.ResizeObserver)new ResizeObserver(fit).observe(box);window.addEventListener('resize',fit);fit();
    if(rs)rs.addEventListener('click',function(){fr.src='proto.html?'+Date.now()});
  })();
