(function(){
  var host=document.getElementById('tvHost'),tpl=document.getElementById('tvTpl');if(!host||!tpl)return;
  var R=host.attachShadow({mode:'open'});R.appendChild(tpl.content.cloneNode(true));

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  R.querySelectorAll('.reveal').forEach(function(n){io.observe(n)});
  var bc=R.getElementById('barCard');
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting){bc.classList.add('in');o.disconnect()}},{threshold:.4}).observe(bc);

  /* ---- real popcorn interaction ---- */
  var $=function(id){return R.getElementById(id)};
  var box=$('pcbox'),tk=$('tk'),btn=$('btn'),st=$('st'),hd=$('hd'),sub=$('sub'),cup0=$('cup0'),lab=$('stLabel'),hint=$('hint');
  var vids=[null,$('v1'),$('v2'),$('v3')];
  var n=0,playing=false,done=false,live=0,tmr,cupStarted=false;
  var fxs=[st,hd,sub];
  function fit(){tk.style.transform='scale('+(box.clientWidth/380)+')'}
  fit();addEventListener('resize',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(box);
  function setLab(t,h){lab.textContent=t;if(h!=null)hint.textContent=h}
  function swap(fn){
    fxs.concat([btn]).forEach(function(e){e.classList.add('out')});
    setTimeout(function(){fn();requestAnimationFrame(function(){fxs.concat([btn]).forEach(function(e){e.classList.remove('out')})})},200);
  }
  function label(){btn.classList.remove('hasi');btn.textContent='통에 팝콘 채우기 ('+n+'/3)'}
  function showOnly(k){for(var i=1;i<=3;i++)vids[i].classList.toggle('show',i===k);if(k>0)cup0.style.visibility='hidden'}
  function rewind(){for(var i=1;i<=3;i++){try{vids[i].pause();vids[i].currentTime=0}catch(e){}}}
  function finishVideo(k){var v=vids[k];if(!v)return;v.onended=null;try{v.pause();v.currentTime=Math.max(0,(v.duration||1.5)-0.001)}catch(e){}}
  function playStep(k){
    var v=vids[k];playing=true;var token=++live;v.dataset.live='1';
    try{v.currentTime=0}catch(e){}
    var p=v.play();
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(token===live)showOnly(k)})});
    v.onended=function(){if(token!==live)return;playing=false;if(k===3)ready()};
    if(p&&p.catch)p.catch(function(){});
  }
  /* fireworks on one canvas */
  var bfx={raf:0,items:[],t0:0,cv:null,cx:null,K:2,mask:null};
  function bfxDraw(t){
    var c=bfx.cx;if(!c)return;
    c.setTransform(bfx.K,0,0,bfx.K,0,0);c.clearRect(0,0,380,174);c.save();c.beginPath();c.arc(279,74,54,0,6.2832);c.rect(256,10,72,64);c.clip();
    var clamp=function(v){return v<0?0:v>1?1:v};
    bfx.items.forEach(function(it){
      var u=clamp((t-it.d)/it.T);if(u<=0||u>=1)return;
      var e=1-Math.pow(1-u,3),gy=it.g*u*u;
      if(it.k==='ray'){
        var al=u<.08?u/.08:1-Math.pow(clamp((u-.45)/.55),1.5);if(al<=0)return;
        var head=it.R*e,tail=it.R*.9*Math.pow(clamp((u-.18)/.82),1.4);
        var ca=Math.cos(it.a),sa=Math.sin(it.a);
        var x0=it.x+ca*tail,y0=it.y+sa*tail+gy,x1=it.x+ca*head,y1=it.y+sa*head+gy;
        var mx=(x0+x1)/2-sa*it.b,my=(y0+y1)/2+ca*it.b,wh=it.w*(1-.35*u),wt=.12,wm=(wt+wh)*.4,nx=-sa,ny=ca;
        var gr=c.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'#FFF3B8');gr.addColorStop(1,'#F0B722');
        c.globalAlpha=al*.5;c.fillStyle=gr;c.beginPath();c.moveTo(x0+nx*wt,y0+ny*wt);
        c.quadraticCurveTo(mx+nx*wm,my+ny*wm,x1+nx*wh,y1+ny*wh);
        c.arc(x1,y1,wh,it.a+Math.PI/2,it.a-Math.PI/2,true);
        c.quadraticCurveTo(mx-nx*wm,my-ny*wm,x0-nx*wt,y0-ny*wt);c.closePath();c.fill();
      }else if(it.k==='dot'){
        var al2=u<.1?u/.1:1-clamp((u-.4)/.6);if(al2<=0)return;
        c.globalAlpha=al2*.5;c.fillStyle='#F6C940';c.beginPath();
        c.arc(it.x+Math.cos(it.a)*it.R*e,it.y+Math.sin(it.a)*it.R*e+gy,it.r,0,6.2832);c.fill();
      }else{
        var pop=u<.25?1.2*u/.25:1.2-.2*clamp((u-.25)/.2),al3=u<.12?u/.12:1-clamp((u-.5)/.5);if(al3<=0)return;
        var r=it.r*pop,cx=it.x,cy=it.y-6*e,rt=it.rot*u;
        c.globalAlpha=al3*.5;c.fillStyle=c.strokeStyle='#FFE98A';c.lineWidth=.8;c.lineJoin='round';c.beginPath();
        for(var q=0;q<10;q++){var rr=q%2?r*.48:r,an=rt+q*Math.PI/5-Math.PI/2;c[q?'lineTo':'moveTo'](cx+Math.cos(an)*rr,cy+Math.sin(an)*rr)}
        c.closePath();c.fill();c.stroke();
      }
    });
    c.restore();c.globalAlpha=1;
    if(bfx.mask&&bfx.mask.complete&&bfx.mask.naturalWidth){c.globalCompositeOperation='destination-out';c.drawImage(bfx.mask,162.7,-.05,232.7,160);c.globalCompositeOperation='source-over'}
  }
  function bfxStop(){if(bfx.raf)cancelAnimationFrame(bfx.raf);bfx.raf=0;bfx.items=[];if(bfx.cx)bfx.cx.clearRect(0,0,380*bfx.K,174*bfx.K)}
  function celebrate(){
    var cv=$('burst');if(!cv||!cv.getContext)return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    if(!bfx.mask){bfx.mask=new Image();bfx.mask.src='img/tv-cupmask.png'}
    if(!bfx.cx){bfx.cv=cv;bfx.cx=cv.getContext('2d');cv.width=380*bfx.K;cv.height=174*bfx.K}
    bfxStop();
    var rnd=function(a,b){return a+Math.random()*(b-a)};
    var FW=[{x:292,y:31,R:20,n:14,w:1.0},{x:246,y:70,R:15,n:11,w:.85},{x:316,y:84,R:13,n:9,w:.7}];
    var dl=[0,260,520].sort(function(){return Math.random()-.5}),it=bfx.items;
    FW.forEach(function(f,fi){
      var off=rnd(0,6.28),d=dl[fi]+rnd(0,50),T=rnd(1000,1200),g=rnd(3,6);
      for(var i=0;i<f.n;i++){var R=f.R*(i%2?rnd(.55,.75):rnd(.9,1.05));
        it.push({k:'ray',x:f.x,y:f.y,a:off+i/f.n*6.2832+rnd(-.12,.12),R:R,w:f.w*rnd(.85,1.2),b:rnd(-.12,.12)*R,d:d,T:T,g:g})}
      for(var m=0;m<5;m++)it.push({k:'dot',x:f.x,y:f.y,a:rnd(0,6.28),R:f.R*rnd(1.05,1.2),r:rnd(.6,1),d:d+rnd(0,80),T:T,g:g});
    });
    var S=[[279,26],[238,50],[322,52],[240,100],[320,100]].sort(function(){return Math.random()-.5});
    for(var q=0;q<2;q++)it.push({k:'star',x:S[q][0],y:S[q][1],r:rnd(2.2,3.2),rot:rnd(-1.4,1.4),d:rnd(150,800),T:rnd(750,900),g:0});
    bfx.t0=performance.now();
    (function loop(){bfxDraw(performance.now()-bfx.t0);if(performance.now()-bfx.t0<2100)bfx.raf=requestAnimationFrame(loop);else bfxStop()})();
  }
  function ready(){
    celebrate();setLab('단계 4 / 5 · 준비 완료 · 불꽃','‘가장 먼저 알림 받기’를 눌러보세요');
    swap(function(){
      tk.classList.add('rdy');
      st.textContent='팝콘 준비 완료';
      hd.innerHTML='팝콘 준비 완료!<br>콘텐츠가 공개되면 알려드릴까요?';
      sub.style.display='none';
      btn.classList.add('hasi');
      btn.innerHTML='<svg class="bi" viewBox="0 0 22 22" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3.200a5.200 5.200 0 0 0-5.200 5.200v3.100L4.200 14.600c-.3.600.1 1.200.8 1.200h12c.7 0 1.100-.6.800-1.200l-1.600-3.100V8.400A5.200 5.200 0 0 0 11 3.200Z"/><path d="M9.200 18.300a2 2 0 0 0 3.600 0"/></svg><span>가장 먼저 알림 받기</span>';
      btn.classList.remove('lock','dn');
    });
  }
  function rollCount(){
    var o=hd.querySelector('.pc-odo');if(!o)return;
    var a=o.querySelector('i:first-child'),b=o.querySelector('i:last-child');
    o.style.width=a.offsetWidth+'px';
    setTimeout(function(){if(!o.isConnected)return;o.style.width=b.offsetWidth+'px';o.classList.add('go')},550);
  }
  function complete(){
    done=true;setLab('단계 5 / 5 · 알림 완료','다시 보려면 ‘다시 해보기’');
    swap(function(){
      tk.classList.add('on-done');
      st.textContent='팝콘 준비 완료';
      hd.innerHTML='파친코 공개 2일 전,<br>4,23<span class="pc-odo"><span class="od"><i>0</i><i>1</i></span></span>명이 팝콘을 준비했어요.';
      rollCount();
      sub.style.display='';sub.textContent='‘파친코’ 공개일에 만나요~🍿';
      btn.classList.remove('hasi');btn.textContent='알림 받기 완료';btn.classList.add('dn');
    });
  }
  btn.addEventListener('click',function(){
    if(!cup0.classList.contains('set')&&n===0){clearTimeout(tmr);cupStarted=true;cup0.classList.remove('in');cup0.classList.add('set')}
    if(done)return;
    if(n<3){
      if(playing&&n>=1)finishVideo(n);
      n++;label();
      if(n===3)btn.classList.add('lock');
      setLab('단계 '+(n+1)+' / 5 · '+n+'/3 채우는 중',n<3?(n===1?'한 번 더!':'마지막 한 번!'):'');
      playStep(n);
      if(n>1)requestAnimationFrame(function(){requestAnimationFrame(function(){vids[n-1].classList.remove('show')})});
    }else if(n===3&&!playing){n=4;complete()}
  });
  function reset(){
    bfxStop();clearTimeout(tmr);live++;
    n=0;playing=false;done=false;
    rewind();showOnly(0);
    for(var i=1;i<=3;i++)vids[i].onended=null;
    tk.classList.remove('on-done','rdy');
    st.textContent='팝콘 준비 중';
    hd.innerHTML='파친코 공개 2일 전,<br>4,230명이 팝콘을 준비했어요.';
    sub.style.display='';sub.textContent='콘텐츠 공개 전 팝콘을 미리 준비하세요🍿';
    btn.className='pc-btn pc-fx';label();
    cup0.style.visibility='visible';cup0.classList.remove('in','set');void cup0.offsetWidth;
    cupStarted=false;setLab('단계 1 / 5 · 시작','‘통에 팝콘 채우기’ 버튼을 눌러보세요');
    startCup();
  }
  function startCup(){
    if(cupStarted)return;cupStarted=true;clearTimeout(tmr);
    tmr=setTimeout(function(){cup0.classList.add('in')},500);
  }
  cup0.addEventListener('animationend',function(){cup0.classList.remove('in');cup0.classList.add('set')});
  var seen=false;
  new IntersectionObserver(function(es){if(es[0].isIntersecting&&!seen){seen=true;startCup()}},{threshold:.5}).observe(box);
  $('reset').onclick=function(){seen=true;reset()};
  vids.forEach(function(v){if(v)v.load()});
  setLab('단계 1 / 5 · 시작');label();
  /* iOS Safari ignores preload: warm the clips up on the first touch */
  var primed=false;
  function prime(){if(primed)return;primed=true;[1,2,3].forEach(function(i){var v=vids[i];try{var p=v.play();if(p&&p.then)p.then(function(){if(!v.dataset.live){v.pause();v.currentTime=0}}).catch(function(){})}catch(e){}})}
  document.addEventListener('pointerdown',prime,{capture:true,once:true});

  /* ---- index rail (same behaviour as POPPIN): click to scroll, highlight the section in view ---- */
  var rlinks=[].slice.call(R.querySelectorAll('#rail a'));
  var rsecs=rlinks.map(function(a){return R.getElementById(a.getAttribute('data-t'))});
  var rreduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  rlinks.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();var s=rsecs[i];if(!s)return;var h=s.querySelector('.sh')||s;h.scrollIntoView({behavior:rreduce?'auto':'smooth',block:'start'})})});
  function rspy(){if(location.hash!=='#tving')return;var y=window.innerHeight*.35,idx=0;rsecs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=y)idx=i});rlinks.forEach(function(a,i){a.classList.toggle('on',i===idx)})}
  addEventListener('scroll',rspy,{passive:true});addEventListener('hashchange',function(){setTimeout(rspy,60)});rspy();
})();
