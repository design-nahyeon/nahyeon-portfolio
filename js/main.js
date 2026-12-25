(function(){
  var views=['poppin','tving','willchair'];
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
    bar.hidden=!id;cur=id;document.body.classList.toggle('is-home',!id);document.documentElement.classList.toggle('pp-on',id==='poppin');document.documentElement.classList.toggle('tv-on',id==='tving');document.documentElement.classList.toggle('wc-on',id==='willchair');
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
    var t=mail.textContent;cb.style.minWidth=cb.offsetWidth+'px'; /* keep the width while the label changes, so Blog does not move */
    function done(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy Email'},1600);launch()}
    function fallback(){var r=document.createRange();r.selectNodeContents(mail);var s=getSelection();s.removeAllRanges();s.addRange(r);cb.textContent='Selected'}
    try{navigator.clipboard.writeText(t).then(done,fallback)}catch(e){fallback()}
  });
  /* a new star rises straight up from the bottom edge of the About Me sky to a random spot (drawn in the sky's canvas, so it stays inside the box) */
  function launch(){var sky=document.getElementById('sky');if(sky&&sky.newStar)sky.newStar()}

  route();
})();
      /* constellation timeline (from Figma) */
  (function(){
    var sky=document.getElementById('sky');if(!sky)return;
    var cv=sky.querySelector('canvas'),cx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var DW=1239,DH=655;
    /* sx,sy = star center, x,yy = initial card position (design px; cards are re-placed on hover).
       Layout: a tree. 'Vision' is the root at the bottom (a little right of centre) and the other stars grow upward from it (no crossing lines):
         design: Vision - POPPIN - Service Design major, which branches to drawing and to the Beauty Industry major - beauty blog
         collaboration: Vision - competitions with teammates - student council events; competitions also link to Service Design
       The hobbies (art exhibitions - live band) are a separate small constellation on the left, not linked to Vision. */
    var C=[
      {y:'2009',e:'🎨',t:'I liked drawing',sx:750,sy:104,x:0,yy:0},
      {y:'Vision',e:'',t:'I keep studying data and AI to make\ndesigns that are persuasive and efficient',sx:730,sy:586,x:0,yy:0},
      {y:'2020',e:'✏️',t:'I ran a beauty blog',sx:382,sy:146,x:0,yy:0},
      {y:'2021',e:'💄',t:'I started at Sungshin W. University,\nmajoring in Beauty Industry',sx:540,sy:236,x:0,yy:0},
      {y:'2022',e:'💻',t:'I began a double major in\nService Design Engineering',sx:722,sy:300,x:0,yy:0},
      {y:'2025',e:'🖼️',t:'I picked up a new hobby:\nvisiting art exhibitions',sx:300,sy:478,x:0,yy:0},
      {y:'2025',e:'📱',t:'I designed and launched POPPIN,\na mobile app',sx:628,sy:452,x:0,yy:0},
      {y:'2025',e:'🏆',t:'I entered several competitions\nwith my teammates and won awards',sx:842,sy:438,x:0,yy:0},
      {y:'2025',e:'🎈',t:'I planned and ran events\nwith the student council,\nworking with many different people',sx:1012,sy:250,x:0,yy:0},
      {y:'2026',e:'🎸',t:'I went to see a band I like live',sx:156,sy:368,x:0,yy:0}
    ];
    var ROOT=1;
    var DECO=[[90,170],[1150,140],[1120,470],[980,590],[430,600]];
    /* lines as [parent, child] by card index. A star's first line is its branch back to Vision;
       later lines to a star that already has a parent are extra links ([4,7] Service Design - competitions).
       [5,9] art - band is the separate hobby constellation */
    var L=[[1,6],[6,4],[4,0],[4,3],[3,2],[1,7],[7,8],[4,7],[5,9]];
    var PAR={};L.forEach(function(l){if(PAR[l[1]]==null)PAR[l[1]]=l[0]});
    /* stars on the hovered star's path back to Vision (its whole branch lights up) */
    function path(i){var s={};while(i!=null&&i>=0){s[i]=1;i=PAR[i]}return s}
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
      if(reduce)draw(0); /* no animation loop with reduced motion: redraw after every resize */
    }
    function P(x,y){return [x*sc,y*sc]}
    function spark(x,y,r,fill){var k=.16*r;cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x+k,y-k,x+r,y);cx.quadraticCurveTo(x+k,y+k,x,y+r);cx.quadraticCurveTo(x-k,y+k,x-r,y);cx.quadraticCurveTo(x-k,y-k,x,y-r);cx.closePath();cx.fillStyle=fill;cx.fill()}
    function draw(ts){
      var t=reduce?0:ts/1000;cx.clearRect(0,0,W,H);
      bg.forEach(function(b){cx.globalAlpha=b.a*(.4+.6*Math.abs(Math.sin(t*b.s+b.p)));cx.fillStyle='#E5E7EB';cx.beginPath();cx.arc(b.x*W,b.y*H,b.r,0,6.283);cx.fill()});
      cx.globalAlpha=1;
      if(!stack){
        cx.lineWidth=1;cx.setLineDash([4,4]);
        var lit=hov>=0?path(hov):{};
        L.forEach(function(l){var a=C[l[0]],b=C[l[1]],pa=P(a.sx,a.sy),pb=P(b.sx,b.sy),on=hov===ROOT?l[0]===ROOT:((lit[l[0]]&&lit[l[1]])||l[0]===hov||l[1]===hov);
          cx.strokeStyle='rgba(255,255,255,'+(on?.4:.2)+')';cx.beginPath();cx.moveTo(pa[0],pa[1]);cx.lineTo(pb[0],pb[1]);cx.stroke()});
        cx.setLineDash([]);
        var all=DECO.map(function(d){return {x:d[0],y:d[1],r:5,on:false}}).concat(C.map(function(c,i){return {x:c.sx,y:c.sy,r:i===ROOT?10:6.5,on:hov===i}}));
        /* stars added by Contact > Copy Email: rise straight up from the bottom edge (with a fading tail), then an arrival ring + brief swell.
           Everything is drawn in this canvas, so the motion is only visible inside the sky box. */
        var now=performance.now(),ms=Math.max(sc,.6);
        NEW.forEach(function(n){var a=(now-n.t0)/1000,p=P(n.x,n.y);
          if(!reduce&&a<n.rise){
            var k=a/n.rise,e=1-Math.pow(1-k,3),y0=DH+16,yy=y0-(y0-n.y)*e,q=P(n.x,yy),tl=(90*(1-e)+18)*ms;
            var gr=cx.createLinearGradient(q[0],q[1],q[0],q[1]+tl);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');
            cx.strokeStyle=gr;cx.lineWidth=2*ms;cx.lineCap='round';cx.beginPath();cx.moveTo(q[0],q[1]);cx.lineTo(q[0],q[1]+tl);cx.stroke();
            all.push({x:n.x,y:yy,r:5.5,on:true});return}
          var b=reduce?9:a-n.rise;
          if(b<1.4){var k2=b/1.4;cx.strokeStyle='rgba(255,255,255,'+(.55*(1-k2))+')';cx.lineWidth=1.2;cx.beginPath();cx.arc(p[0],p[1],(6+34*k2)*ms,0,6.283);cx.stroke()}
          all.push({x:n.x,y:n.y,r:5.5*(b>=.6?1:1+.8*(1-b/.6)),on:b<.6})});
        all.forEach(function(s,i){var p=P(s.x,s.y),tw=reduce?1:.88+.12*Math.sin(t*2.2+i*1.9),r=s.r*(s.on?1.5:1)*tw*Math.max(sc,.6);
          cx.save();cx.shadowColor='rgba(156,163,175,'+(s.on?.95:.6)+')';cx.shadowBlur=s.on?22:12;spark(p[0],p[1],r*1.15,'#6B7280');cx.restore();
          spark(p[0],p[1],r,'#E5E7EB');spark(p[0],p[1],r*.5,'#fff')});
      }
      if(!reduce)requestAnimationFrame(draw);
    }
    /* new stars from Contact > Copy Email. sky.newStar() picks a random empty spot in the upper sky and starts the rise.
       Not shown when the sky is a card list (mobile). Up to 12 are kept; they reset on reload. */
    var NEW=[];
    function pick(){
      var pts=C.map(function(c){return [c.sx,c.sy]}).concat(DECO,NEW.map(function(n){return [n.x,n.y]})),best=null,bd=-1;
      /* random spot in the upper sky; the first one at least 70px clear of other stars wins */
      for(var k=0;k<60;k++){var x=80+Math.random()*(DW-160),y=40+Math.random()*300,m=1e9;
        pts.forEach(function(p){m=Math.min(m,Math.hypot(p[0]-x,p[1]-y))});if(m>=70)return [x,y];if(m>bd){bd=m;best=[x,y]}}
      return best;
    }
    sky.newStar=function(){
      if(stack||!W)return;var p=pick();
      NEW.push({x:p[0],y:p[1],t0:performance.now(),rise:1+.7*(DH-p[1])/DH});if(NEW.length>12)NEW.shift();
      if(reduce)draw(0);
    };
    /* card beside its star, on the outer side of the branch (away from Vision) when it fits; Vision's card sits beside it (it is at the bottom) */
    function place(i){var c=cards[i],d=C[i],w=c.offsetWidth,h=c.offsetHeight,g=20,l,t;
      if(i===ROOT){l=d.sx-g-w;if(l<10)l=d.sx+g;t=d.sy-h/2}
      else{var out=d.sx<C[ROOT].sx?d.sx-g-w:d.sx+g,inn=d.sx<C[ROOT].sx?d.sx+g:d.sx-g-w;l=(out>=10&&out+w<=DW-10)?out:inn;t=d.sy-h/2}
      l=Math.max(10,Math.min(l,DW-w-10));t=Math.max(10,Math.min(t,DH-h-10));c.style.left=l+'px';c.style.top=t+'px'}
    function hl(i){hov=i;if(i>=0&&!stack)place(i);cards.forEach(function(c,k){c.classList.toggle('on',k===i)});if(reduce)draw(0)}
    sky.addEventListener('mousemove',function(e){if(stack)return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc;
      var best=-1,bd=30;C.forEach(function(c,i){var d=Math.hypot(c.sx-x,c.sy-y);if(d<bd){bd=d;best=i}});if(best!==hov)hl(best)});
    sky.addEventListener('mouseleave',function(){hl(-1)});
    sky.addEventListener('click',function(e){if(stack)return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc,best=-1,bd=30;C.forEach(function(c,i){var d=Math.hypot(c.sx-x,c.sy-y);if(d<bd){bd=d;best=i}});hl(best===hov?-1:best)});
    window.addEventListener('resize',size);window.addEventListener('hashchange',function(){setTimeout(size,60)});window.addEventListener('load',function(){setTimeout(size,200)});if(window.ResizeObserver&&sky.parentElement)new ResizeObserver(function(){if(sky.parentElement.clientWidth&&Math.abs(sky.parentElement.clientWidth-W)>1)size()}).observe(sky.parentElement);
    size();requestAnimationFrame(draw);
  })();
  /* glass segmented filter (.seg): liquid-glass lens that follows the chips' aria-pressed.
     The filter click handler above is untouched; this only moves the lens.
     Press & hold = lens opens toward the pressed chip; drag = lens follows; release = selects the chip under the lens. */
  (function(){
    var seg=document.querySelector('.seg');if(!seg)return;
    var chips=[].slice.call(seg.querySelectorAll('.chip'));if(!chips.length)return;
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');

    /* lens: .thumb > .thumb-in > one bold label clone per chip, clipped by the lens shape */
    var old=seg.querySelector('.thumb');if(old)old.remove();
    var thumb=document.createElement('span');thumb.className='thumb';thumb.setAttribute('aria-hidden','true');
    var inner=document.createElement('span');inner.className='thumb-in';thumb.appendChild(inner);
    chips.forEach(function(c){c.dataset.label=c.textContent.trim();var s=document.createElement('span');s.textContent=c.dataset.label;inner.appendChild(s);});
    seg.insertBefore(thumb,seg.firstChild);

    var cur={x:0,w:0},anims=[],pressing=false,preview=null,down=null,suppressUntil=0;
    function active(){return chips.filter(function(c){return c.getAttribute('aria-pressed')==='true'})[0]||chips[0]}
    function rect(c){return {x:c.offsetLeft,w:c.offsetWidth}}
    function layout(){
      var cs=getComputedStyle(seg);
      inner.style.paddingLeft=cs.paddingLeft;inner.style.gap=cs.columnGap==='normal'?'0px':cs.columnGap;
      chips.forEach(function(c,i){inner.children[i].style.width=c.offsetWidth+'px'});
    }
    function set(x,w){thumb.style.width=w+'px';thumb.style.transform='translateX('+x+'px)';inner.style.transform='translateX('+(-x)+'px)';cur={x:x,w:w}}
    function visual(){ /* where the lens is right now (safe mid-flight) */
      if(!anims.length)return cur;
      var cs=getComputedStyle(thumb),m=new DOMMatrix(cs.transform);
      return {x:m.m41,w:parseFloat(cs.width)};
    }
    /* mobile: keep the chip under the lens inside the scrollable track */
    function reveal(c){
      if(seg.scrollWidth<=seg.clientWidth)return;
      var l=c.offsetLeft-8,r=c.offsetLeft+c.offsetWidth+8;
      if(l<seg.scrollLeft)seg.scrollLeft=l;else if(r>seg.scrollLeft+seg.clientWidth)seg.scrollLeft=r-seg.clientWidth;
    }
    function moveTo(t,instant){
      /* already gliding to this chip (e.g. press started the slide, then the click confirms it): let it finish, don't restart */
      if(!instant&&anims.length&&Math.abs(cur.x-t.x)<.5&&Math.abs(cur.w-t.w)<.5)return;
      var from=visual();
      anims.forEach(function(a){a.cancel()});anims=[];
      if(instant||reduce.matches||!from.w||!t.w||(Math.abs(from.x-t.x)<.5&&Math.abs(from.w-t.w)<.5)){set(t.x,t.w);if(!pressing)thumb.classList.remove('is-glass');return}
      /* one continuous slide: position and width glide together on a soft ease-out. Longer trips take a little longer. */
      var dist=Math.abs(t.x-from.x),dur=Math.round(Math.max(320,Math.min(480,280+dist*.7)));
      var ease='cubic-bezier(.25,1,.5,1)';
      var a1=thumb.animate([{transform:'translateX('+from.x+'px)',width:from.w+'px'},{transform:'translateX('+t.x+'px)',width:t.w+'px'}],{duration:dur,easing:ease});
      var a2=inner.animate([{transform:'translateX('+(-from.x)+'px)'},{transform:'translateX('+(-t.x)+'px)'}],{duration:dur,easing:ease});
      anims=[a1,a2];set(t.x,t.w);thumb.classList.add('is-glass');
      a1.finished.then(function(){
        if(anims[0]!==a1)return;
        anims=[];if(!pressing)thumb.classList.remove('is-glass');
      }).catch(function(){});
    }
    function sync(instant){var a=active();if(!a.offsetWidth)return;moveTo(rect(a),instant);reveal(a)}
    function relayout(){layout();if(!pressing)sync(true)}

    /* selection changed by anyone (filter click, keyboard, drag) -> animate */
    new MutationObserver(function(){if(!pressing)sync(false)}).observe(seg,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
    if(window.ResizeObserver)new ResizeObserver(relayout).observe(seg);
    window.addEventListener('resize',relayout);window.addEventListener('load',relayout);
    window.addEventListener('hashchange',function(){setTimeout(relayout,50)});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout);
    relayout();

    /* press & hold / drag */
    function chipAt(x){
      var best=null,bd=1e9;
      chips.forEach(function(c){var r=c.getBoundingClientRect(),d=x<r.left?r.left-x:x>r.right?x-r.right:0,m=Math.abs(x-(r.left+r.right)/2);
        if(d<bd||(d===bd&&m<best.m)){bd=d;best={c:c,m:m}}});
      return best&&best.c;
    }
    function show(c){if(preview===c)return;preview=c;moveTo(rect(c),false);reveal(c)}
    seg.addEventListener('pointerdown',function(e){
      if(e.button!==0&&e.pointerType==='mouse')return;
      var c=e.target.closest&&e.target.closest('.chip');if(!c)return;
      down={x:e.clientX,id:e.pointerId};
      pressing=true;seg.classList.add('is-press');thumb.classList.add('is-glass');preview=active();
      if(c!==active())show(c);
      window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);
    });
    function move(e){if(!down||e.pointerId!==down.id)return;var c=chipAt(e.clientX);if(c)show(c)}
    function finish(){
      window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);
      pressing=false;seg.classList.remove('is-press');down=null;
    }
    function up(e){
      if(!down||e.pointerId!==down.id)return;
      var target=preview||active();finish();
      suppressUntil=Date.now()+120; /* swallow the native click that follows pointerup; selection goes through target.click() below */
      if(target!==active())target.click();else sync(false);
      preview=null;
      if(!anims.length)thumb.classList.remove('is-glass');
    }
    function cancel(){finish();preview=null;suppressUntil=Date.now()+120;sync(false)}
    seg.addEventListener('click',function(e){if(Date.now()<suppressUntil&&e.detail>0){e.stopImmediatePropagation();e.preventDefault()}},true);

    /* keyboard: arrows / Home / End move the selection */
    seg.addEventListener('keydown',function(e){
      var i=chips.indexOf(active()),n;
      if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%chips.length;
      else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i-1+chips.length)%chips.length;
      else if(e.key==='Home')n=0;else if(e.key==='End')n=chips.length-1;else return;
      e.preventDefault();chips[n].click();chips[n].focus();
    });
  })();
  /* claim gradient */
  (function(){
    var cl=document.querySelector('.h-claim'),g=cl&&cl.querySelector('.grad');
    function gr(){if(!g||!cl.offsetWidth)return;g.style.backgroundSize=cl.offsetWidth+'px 100%';g.style.backgroundPosition=(-(g.offsetLeft))+'px 0'}
    gr();window.addEventListener('resize',gr);window.addEventListener('load',gr);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(gr);
  })();

  /* POPPIN: transparent bar over hero */
  (function(){
    var bar=document.querySelector('.bar');if(!bar)return;
    function u(){
      if(location.hash==='#tving'){var th=document.getElementById('tvHost'),he=th&&th.shadowRoot&&th.shadowRoot.querySelector('.hero');bar.classList.toggle('over',!!he&&window.scrollY<he.offsetHeight-bar.offsetHeight);return}
      if(location.hash!=='#poppin'){bar.classList.remove('over');return}bar.classList.toggle('over',(function(){var ph=document.getElementById('ppHost'),pb=ph&&ph.shadowRoot&&ph.shadowRoot.getElementById('bn');return !!pb&&window.scrollY<pb.offsetHeight-bar.offsetHeight})())}
    window.addEventListener('scroll',u,{passive:true});window.addEventListener('hashchange',function(){setTimeout(u,60)});window.addEventListener('resize',u);window.addEventListener('load',u);u();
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

  /* projects carousel: side arrows move one card; an arrow is off when there is nothing more on its side */
  (function(){
    var g=document.getElementById('gfiles'),p=document.getElementById('gPrev'),n=document.getElementById('gNext');if(!g||!p||!n)return;
    var still=matchMedia('(prefers-reduced-motion:reduce)');
    function sync(){
      var max=g.scrollWidth-g.clientWidth,f=document.activeElement;
      p.disabled=g.scrollLeft<4;n.disabled=g.scrollLeft>max-4;
      if(f===n&&n.disabled&&!p.disabled)p.focus({preventScroll:true});else if(f===p&&p.disabled&&!n.disabled)n.focus({preventScroll:true});
    }
    function go(d){var c=g.children;g.scrollBy({left:d*(c[1].offsetLeft-c[0].offsetLeft),behavior:still.matches?'auto':'smooth'})}
    p.addEventListener('click',function(){go(-1)});n.addEventListener('click',function(){go(1)});
    g.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);
    if(window.ResizeObserver)new ResizeObserver(sync).observe(g);
    sync();
  })();

  /* cards without a page yet (data-soon): show a short message instead of opening */
  (function(){
    var t=document.getElementById('soonToast'),tm=0;if(!t)return;
    function show(e){e.preventDefault();e.stopPropagation();t.textContent='이 프로젝트는 준비 중입니다.';t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},2400)}
    document.querySelectorAll('[data-soon]').forEach(function(a){
      a.addEventListener('click',show);
      a.addEventListener('keydown',function(e){if(e.key===' ')show(e)});
    });
    addEventListener('hashchange',function(){t.classList.remove('on')});
  })();

  /* home info bubble: opens by itself on first entry, then on mouse hover or keyboard focus, toggles on tap; closes on leave, blur, outside tap or Esc */
  (function(){
    var w=document.getElementById('webInfo');if(!w)return;
    var b=w.querySelector('button'),touch=false;
    function set(on){w.classList.toggle('on',on)}
    w.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')set(true)});
    w.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')set(false)});
    b.addEventListener('pointerdown',function(e){touch=e.pointerType!=='mouse'});
    b.addEventListener('click',function(){if(touch)set(!w.classList.contains('on'));else set(true);touch=false});
    b.addEventListener('focus',function(){if(b.matches(':focus-visible'))set(true)});
    b.addEventListener('blur',function(){set(false)});
    document.addEventListener('pointerdown',function(e){if(!w.contains(e.target))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    /* first time home is on screen after a page load: open by itself once, close after 4s. Any pointer or focus on it cancels the timer */
    var shown=false,t=0;
    function stop(){clearTimeout(t);t=0}
    ['pointerenter','pointerdown','focusin'].forEach(function(n){w.addEventListener(n,stop)});
    function auto(){
      if(shown||t)return;
      t=setTimeout(function(){
        t=0;if(shown||!w.offsetWidth||scrollY>40)return;
        shown=true;set(true);t=setTimeout(function(){t=0;set(false)},4000);
      },900);
    }
    auto();addEventListener('hashchange',auto);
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
