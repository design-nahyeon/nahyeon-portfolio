(function(){
  var host0=document.getElementById('ppHost'),tpl=document.getElementById('ppTpl');
  var R=host0.attachShadow({mode:'open'});R.appendChild(tpl.content.cloneNode(true));

  /* ---------- prototype ---------- */
  var H={s02:1603,s05:1711,s06:1782,s07:2116,s08:1559,s10:1434,s17:1556};
  var SC={
    s02:{chz:1,gnb:'home',cs:[{y:764,i:'car_hot2',w:972},{y:1030,i:'car_end2',w:808},{y:1296,i:'car_new2',w:972}],sb:1,bottom:100,hs:[{r:[20/375,386/1603,335/375,52/1603],to:'s03',btn:1}]},
    s03:{fixed:1,hs:[{r:[.8,.06,.15,.06],to:'s05'},{r:[.02,.06,.14,.07],to:'s02'}],
      selImg:'s03_sel',chips:[[0.0893,0.3867,0.256,0.0493],[0.3667,0.3867,0.256,0.0493],[0.644,0.3867,0.256,0.0493],[0.0453,0.4951,0.4853,0.0493],[0.552,0.4951,0.4027,0.0493],[0.0707,0.564,0.4667,0.0493],[0.5587,0.564,0.3707,0.0493]],
      cta:[.05,.862,.894,.064],ctaTo:'s04',ctaText:'다음'},
    s04:{fixed:1,img:'s04b',selImg:'s04_sel',chipsOn:[0,1,2,4,8],chips:[[0.0427,0.3867,0.304,0.0499],[0.3707,0.3861,0.2587,0.0505],[0.6533,0.3867,0.304,0.0493],[0.1373,0.4606,0.3973,0.0493],[0.56,0.46,0.304,0.0499],[0.1147,0.5339,0.4107,0.0499],[0.552,0.5339,0.3333,0.0499],[0.1013,0.6078,0.256,0.0493],[0.384,0.6071,0.224,0.0505],[0.6347,0.6078,0.264,0.0499],[0.0773,0.6817,0.2667,0.0493],[0.3707,0.6817,0.224,0.0493],[0.6213,0.6817,0.3013,0.0493]],hs:[{r:[.8,.06,.15,.06],to:'s05'},{r:[.05,.86,.89,.07],to:'s05',btn:1},{r:[.02,.06,.14,.07],to:'s03'}]},
    s05:{gnb:'home',main:1,cats:{band:[1356,60],cy:1390.5,xs:[87.5,199.5,312,423.5,535.5,647.5],t:['패션/뷰티','가구/소품','식품/음료','게임','캐릭터','추가하기']},cs:[{y:867,i:'car_hot5',w:972},{y:1133,i:'car_end5',w:808},{y:1399,i:'car_new5',w:972}],sb:1,bottom:100,hs:[]},
    s06:{s6:1,gnb:'search',title:['팝업 찾기',55],top:100,bottom:100,hs:[],nav:{1:'s06',2:'s08'}},
    s07:{topCar:1,chk2:[40/750,2870/4232,40/750,40/4232],hs:[{r:[36/750,2858/4232,380/750,64/4232],chk2t:1}],swipe:'s06',hint:1,rv:1,sb:1,sbScroll:1,star:[289/375,600/2116,36/375,36/2116]},
    s08:{gnb:'fav',title:['관심 팝업',52],top:100,bottom:100,hs:[],nav:{1:'s06',2:'s08'},s8:1,car:1},
    s09:{fixed:1,hs:[{r:[.02,.05,.14,.07],to:'s08'},{r:[.03,.185,.94,.075],to:'s10'},{r:[.03,.26,.94,.07],to:'s10'},{r:[.03,.33,.94,.07],to:'s10'}]},
    s10:{car:1,top:100,bottom:100,hs:[{r:[.8,385/1434,.18,42/1434],to:'s11'}],topHs:[{r:[.02,.45,.18,.45],to:'s09'}]},
    s11:{fixed:1,hs:[{r:[.31,.80,.38,.055],toast:'약속 잡기는 준비 중이에요',after:[2,3]},{r:[0,0,1,.55],sheet:1},{r:[.04,.05,.14,.06],sheet:1}]},
    s12:{fixed:1,hs:[{r:[.03,.30,.4,.12],to:'s12b'},{r:[.02,.06,.14,.07],to:'s05'}]},
    s12b:{fixed:1,img:'s12b_a',chat:1,hs:[{r:[305/375,466/812,50/375,48/812],send:1,btn:1},{r:[.02,.06,.14,.07],to:'s12'}]},
    s13:{fixed:1,auto:['s14',2800],prog:[0,50,2000],zone:'z13',hs:[{r:[.03,.07,.12,.05],to:'s12'}]},
    s14:{fixed:1,auto:['s15',2800],prog:[50,80,2000],zone:'z14',hs:[{r:[.03,.07,.12,.05],to:'s12'}]},
    s15:{fixed:1,hs:[{r:[.15,.78,.32,.075],to:'s16'},{r:[.49,.78,.32,.075],to:'s12'},{r:[.03,.07,.12,.05],to:'s12'}]},
    s16:{fixed:1,chk:[92/750,1271/1624,42/750,42/1624],hs:[{r:[90/750,1262/1624,560/750,64/1624],chktoggle:1},{r:[.04,.868,.89,.062],to:'s17',toast:'관심 팝업에 저장됐어요',btn:1},{r:[.3,.945,.4,.035],to:'s12'},{r:[.03,.07,.12,.05],to:'s15'}]},
    s17:{gnb:'fav',title:['관심 팝업',52],top:100,bottom:100,hs:[],s8:'g',car:1}
  };
  var SECT=[{start:'s02'},{start:'s12'},{start:'s08'},{start:'s06'}];
  var screen=R.getElementById('screen'),toast=R.getElementById('toast');
  var els={},cur=null,sect=0,timer=null,toastT=null;
  var chev='<svg viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  function pct(v){return (v*100).toFixed(3)+'%';}
  function box(el,r){el.style.left=pct(r[0]);el.style.top=pct(r[1]);el.style.width=pct(r[2]);el.style.height=pct(r[3]);}
  /* selected-chip boxes in s03_sel/s04_sel image px [x,y,w,h]: the outer edge of the baked 2px outline, measured per chip
     (scan of the centre row/column for the line colour). css .chipsel.on draws its border exactly on this box. */
  var SELPX={
    s03:[[67,628,192,80],[275,628,192,80],[483,628,192,80],[34,804,364,80],[414,804,302,80],[53,916,350,80],[419,916,278,80]],
    s04:[[32,628,228,81],[278,627,194,82],[490,628,228,80],[103,748,298,80],[420,747,228,81],[86,867,308,81],[414,867,250,81],[76,987,192,80],[288,986,168,82],[476,987,198,81],[58,1107,200,80],[278,1107,168,80],[466,1107,226,80]]
  };
  function selRect(id,ci,c){var p=SELPX[id]&&SELPX[id][ci];return p?[p[0]/750,p[1]/1624,p[2]/750,p[3]/1624]:c;}
  /* category labels baked into a screen image: cover the label band (white) and draw the labels as text.
     c = {band:[top,height], cy:label centre y, xs:[centre x...], t:[label...]}, all in image px of an iw x ih image */
  function mkCats(c,iw,ih){var f=document.createDocumentFragment(),cv=document.createElement('div');cv.className='catc';
    cv.style.top=(c.band[0]/ih*100)+'%';cv.style.height=(c.band[1]/ih*100)+'%';f.appendChild(cv);
    c.t.forEach(function(t,i){var l=document.createElement('span');l.className='catl';l.textContent=t;l.style.left=(c.xs[i]/iw*100)+'%';l.style.top=(c.cy/ih*100)+'%';f.appendChild(l);});
    return f;}
  function hot(h){var e=document.createElement('div');e.className='hs hint'+(h.btn?' btn':'');box(e,h.r);
    e.addEventListener('click',function(ev){ev.stopPropagation();if(h.send){sendLink();return;}if(h.chktoggle){toggleChk();return;}if(h.chk2t){toggleChk2();return;}if(h.sheet){closeSheet();return;}if(h.toast)say(h.toast);if(h.to)go(h.to);if(h.after){setStep(h.after[0],h.after[1]);setFin(h.after[0],true);}});return e;}
  function build(id){
    var d=SC[id],url='img/'+(d.img||id)+'.webp';
    var sc=document.createElement('div');sc.className='sc'+(d.fixed?' fixed':'');sc.dataset.id=id;
    var inn=document.createElement('div');inn.className='in';
    var img=document.createElement('img');img.src=url;img.alt='';img.draggable=false;
    if(!d.fixed){inn.style.aspectRatio='375 / '+H[id];}
    if(d.s8){buildS8(inn,url,d.s8);inn.style.aspectRatio='auto';}else if(d.s6){buildS6(inn,url,d);inn.style.aspectRatio='auto';}else{inn.appendChild(img);if(d.pad){padImg(inn,img,id,d.pad);}}
    if(d.cs){d.cs.forEach(function(c){inn.appendChild(mkStrip(c.i,c.w,c.y,H[id]+(d.pad||0)));});}
    if(d.cats){inn.appendChild(mkCats(d.cats,750,H[id]*2));}
    if(d.main){var mc=mkMain(H[id]+(d.pad||0));inn.appendChild(mc);inn.appendChild(mkDots(mc,H[id]+(d.pad||0)));}
    if(id==='s11'){sheetSplit(inn,img,sc);}
    if(d.rv){buildRev(inn,H[id]);}
    if(d.topCar){buildTopCar(inn,H[id]);}if(d.chk2){buildChk2(inn,d.chk2);}
    if(d.chk){buildChk(inn,d.chk);}
    if(d.car&&!d.s8&&!d.s6){var cf=CARS[id]||CAR;cf.ys.forEach(function(y,i){var c=mkCar(url,y,cf.sets[i],(y/H[id]*100)+'%',null,cf.tap);c.style.height=(152/H[id]*100)+'%';inn.appendChild(c);});}
    if(CARDS[id]&&!d.s8&&!d.s6){inn.appendChild(mkCtxt((CARS[id]||CAR).ys,0,CARDS[id]));}
    if(d.star){buildStar(inn,d.star);}
    if(d.chat){buildChat(inn);}
    if(d.zone){inn.appendChild(ZONES[d.zone]());}
    if(d.chz){inn.appendChild(buildChips(H[id]));}
    if(d.gnb&&d.bottom){var gc=document.createElement('div');gc.className='cover';gc.style.cssText='top:auto;bottom:0;height:calc(102px*var(--k))';/* not px(): cqw here has no container and would resolve against the browser viewport */inn.appendChild(gc);}
    (d.hs||[]).forEach(function(h){inn.appendChild(hot(h));});
    (d.chips||[]).forEach(function(c,ci){
      var hs=document.createElement('div');hs.className='hs hint';box(hs,c);
      var g=selRect(id,ci,c);
      var sel=document.createElement('div');sel.className='chipsel';box(sel,g);if(d.selImg){sel.style.backgroundImage='url(img/'+d.selImg+'.webp)';sel.style.backgroundSize=(100/g[2])+'% '+(100/g[3])+'%';sel.style.backgroundPosition=(g[0]/(1-g[2])*100)+'% '+(g[1]/(1-g[3])*100)+'%';sel.style.backgroundRepeat='no-repeat';}if(d.chipsOn&&d.chipsOn.indexOf(ci)>=0){sel.classList.add('on');sel.dataset.init='1';}
      hs.addEventListener('click',function(){sel.classList.toggle('on');syncCta(sc);});
      inn.appendChild(sel);inn.appendChild(hs);
    });
    if(d.cta){
      var cta=document.createElement('div');cta.className='cta';box(cta,d.cta);cta.textContent=d.ctaText;inn.appendChild(cta);
      var ch=document.createElement('div');ch.className='hs';box(ch,d.cta);ch.style.display='none';ch.dataset.cta='1';ch.classList.add('btn');ch.addEventListener('pointerdown',function(){cta.classList.add('prs');});['pointerup','pointerleave','pointercancel'].forEach(function(t){ch.addEventListener(t,function(){cta.classList.remove('prs');});});
      ch.addEventListener('click',function(){go(d.ctaTo);});inn.appendChild(ch);
    }
    sc.appendChild(inn);screen.appendChild(sc);
    if(d.sb){var sw=document.createElement('div');sw.className='ov t sbw';sw.innerHTML='<div class="bl"></div><img src="img/statusbar.webp" alt="" draggable="false">';sw.style.display='none';screen.appendChild(sw);els[id+'_t']=sw;
      if(d.sbScroll){sw.style.opacity='0';sc.addEventListener('scroll',function(){sw.style.opacity=sc.scrollTop>380?'1':'0';});}}
    if(d.top){var t=document.createElement('div');t.className='ov t';t.style.height='calc('+d.top+'px*var(--k))';t.style.backgroundImage='url('+url+')';
      (d.topHs||[]).forEach(function(h){t.appendChild(hot(h));});if(d.title){var ti=document.createElement('div');ti.className='ttl';ti.textContent=d.title[0];ti.style.top='calc('+d.title[1]+'px*var(--k))';t.appendChild(ti);}t.style.display='none';screen.appendChild(t);els[id+'_t']=t;}
    if(d.bottom){var b=document.createElement('div');b.className='ov b';b.style.height='calc('+(d.gnb?117:d.bottom)+'px*var(--k))';b.style.backgroundImage='url('+(d.gnb?'img/gnb_'+d.gnb+'.webp':url)+')';if(d.gnb){b.style.backgroundSize='100% 100%';var ai={home:0,search:1,fav:2}[d.gnb];['홈','팝업 찾기','관심 팝업','마이 페이지'].forEach(function(t,i){var l=document.createElement('span');l.className='gl'+(i===ai?' on':'');l.textContent=t;l.style.left=([14.27,38,61.87,85.6][i])+'%';b.appendChild(l);});}
      if(d.nav){[[.26,1],[.51,2]].forEach(function(p){var k=p[1];if(!d.nav[k])return;var h=document.createElement('div');h.className='hs';box(h,[p[0],.2,.24,.75]);h.addEventListener('click',function(){if(cur!==d.nav[k])go(d.nav[k]);});b.appendChild(h);});}
      b.style.display='none';screen.appendChild(b);els[id+'_b']=b;}
    if(d.hint){var hi=document.createElement('div');hi.className='swhint';hi.textContent='오른쪽으로 밀어서 나가기 →';hi.style.display='none';screen.appendChild(hi);els[id+'_k']=hi;}
    if(d.swipe){bindSwipe(sc,d.swipe);}
    if(d.back){var bk=document.createElement('button');bk.className='back';bk.setAttribute('aria-label','뒤로');bk.innerHTML=chev;bk.style.display='none';bk.addEventListener('click',function(){go(d.back);});screen.appendChild(bk);els[id+'_k']=bk;}
    els[id]=sc;
  }
  function syncCta(sc){
    var any=sc.querySelectorAll('.chipsel.on').length>0;
    var c=sc.querySelector('.cta'),h=sc.querySelector('[data-cta]');
    if(c){c.classList.toggle('on',any);}if(h){h.style.display=any?'block':'none';}
  }
  function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){toast.classList.remove('on');},1800);}
  function go(id){
    clearTimeout(timer);
    var keep=(id==='s11'&&cur==='s10');
    if(id!=='s10'&&id!=='s11'&&els.s10){els.s10.classList.remove('on');['_t','_b','_k'].forEach(function(s){if(els['s10'+s])els['s10'+s].style.display='none';});}
    if(cur&&!keep){els[cur].classList.remove('on');['_t','_b','_k'].forEach(function(s){if(els[cur+s])els[cur+s].style.display='none';});}
    var from=cur;cur=id;var sc=els[id];sc.classList.add('on');if(!(id==='s10'&&from==='s11'))sc.scrollTop=0;sc.style.transform='';sc.classList.remove('slout');
    if(id==='s11')openSheet(sc);
    if(id==='s12b')chatEnter(sc);
    if(id==='s07'&&from==='s06'){sc.classList.remove('slin');void sc.offsetWidth;sc.classList.add('slin');}
    ['_t','_b','_k'].forEach(function(s){if(els[id+s])els[id+s].style.display='';});
    var d=SC[id];if(d.auto){timer=setTimeout(function(){go(d.auto[0]);},d.auto[1]);}
    stopList();
    if(d.prog)runProgress(sc,d.prog[0],d.prog[1],d.prog[2]);
    if(id==='s14')startList(sc);
    markSteps(id);
    if(id==='s07'){if(starEl)starEl.classList.toggle('on',saved);var hh=els.s07_k;if(hh){hh.style.animation='none';void hh.offsetWidth;hh.style.animation='';}}
    if(id==='s16')resetChk();if(id==='s07')resetChk2();
    if(d.main)initMain(sc);
    if(d.chz)fitChips(sc);
    if(d.car||d.s6||d.cs)nudge(sc);
  }
  /* s12b chat (v2): greeting bounce-in, link bubble rises from behind the input bar, fade-out then s13 fade-in */
  var chat2St=false,chat2Busy=false,FADE=300,WAIT=1600;
  function buildChat(inn){
    if(!chat2St){chat2St=true;var st=document.createElement('style');st.textContent=
      '.in img.cl2{position:absolute!important;pointer-events:none;max-width:none!important;margin:0}'+
      '.in img.cl2.b{left:0;top:0;width:100%!important;height:100%!important;opacity:0;transition:opacity .16s linear}'+
      '.in img.cl2.p{left:0;top:'+(460/8.12)+'%;width:100%!important;height:'+(60/8.12)+'%!important;opacity:0;transition:opacity .16s linear}'+
      '.in img.cl2.g{left:'+(20/3.75)+'%;top:'+(165/8.12)+'%;width:'+(216/3.75)+'%!important;height:'+(84/8.12)+'%!important;transform:scale(0);transform-origin:top left}'+
      '.in img.cl2.g.play{animation:cl2zoom .6s linear .3s both}'+
      '.in img.cl2.u{left:'+(85/3.75)+'%;top:'+(269/8.12)+'%;width:'+(270/3.75)+'%!important;height:'+(44/8.12)+'%!important;opacity:0}'+
      '.in img.cl2.u.play{animation:cl2rise .6s cubic-bezier(.2,.8,.2,1) both}'+
      '@keyframes cl2zoom{0%{transform:scale(0);animation-timing-function:cubic-bezier(.2,.8,.3,1)}62%{transform:scale(1.06);animation-timing-function:ease-in-out}82%{transform:scale(.985);animation-timing-function:ease-in-out}100%{transform:scale(1)}}'+
      '@keyframes cl2rise{0%{opacity:0;transform:translateY('+(201/44*100)+'%)}12%{opacity:1}100%{opacity:1;transform:none}}'+
      '@media(prefers-reduced-motion:reduce){.in img.cl2.g.play{animation:none;transform:none}.in img.cl2.u.play{animation:none;opacity:1}}';
      R.appendChild(st);}
    ['b:s12b_b','g:s12b_greet3','u:s12b_url2','p:s12b_bar'].forEach(function(s){var a=s.split(':'),im=document.createElement('img');im.src='img/'+a[1]+'.webp';im.alt='';im.draggable=false;im.className='cl2 '+a[0];inn.appendChild(im);});
  }
  function chatEnter(sc){
    chat2Busy=false;sc.style.transition='none';sc.style.opacity='';
    var b=sc.querySelector('img.cl2.b'),p=sc.querySelector('img.cl2.p'),g=sc.querySelector('img.cl2.g'),u=sc.querySelector('img.cl2.u');if(!g)return;
    [b,p].forEach(function(e){e.style.transition='none';e.style.opacity='0';});
    g.classList.remove('play');u.classList.remove('play');
    void sc.offsetWidth;
    sc.style.transition='';[b,p].forEach(function(e){e.style.transition='';});
    g.classList.add('play');
  }
  function sendLink(){
    if(chat2Busy)return;var sc=els.s12b;if(!sc)return;chat2Busy=true;
    var b=sc.querySelector('img.cl2.b'),p=sc.querySelector('img.cl2.p'),u=sc.querySelector('img.cl2.u');
    b.style.opacity='1';p.style.opacity='1';u.classList.add('play');
    clearTimeout(timer);
    timer=setTimeout(function(){
      if(cur!=='s12b')return;
      if(reduce){go('s13');return;}
      var n=els.s13;n.style.transition='none';n.style.opacity='1';
      go('s13');sc.classList.add('on');
      n.classList.remove('slin');void n.offsetWidth;n.classList.add('slin');
      setTimeout(function(){sc.classList.remove('on');n.style.transition='';n.style.opacity='';n.classList.remove('slin');},460);
    },reduce?500:WAIT);
  }
  function resetChips(){R.querySelectorAll('.chipsel').forEach(function(c){c.classList.toggle('on',c.dataset.init==='1');});if(els.s03)syncCta(els.s03);}
  function section(i){
    sect=(i+SECT.length)%SECT.length;
    R.querySelectorAll('#pinfo .slide').forEach(function(s,n){s.classList.toggle('on',n===sect);});
    resetChips();setSaved(false);setFin(sect,false);go(SECT[sect].start);
  }

  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* ---------- flows: headline, n/4 counter, step guide ---------- */
  var FLOWS=[
    {tag:'Main home',h:'취향 설정 10초,\n관심 있는 팝업만\n빠르게 찾아요.',steps:['내 취향 설정하기','선호하는 팝업 유형 선택하기','나의 관심사 선택하기','맞춤 팝업 확인하기'],map:{s02:0,s03:1,s04:2,s05:3}},
    {tag:'share to save',h:'SNS에서 찾은 팝업,\n링크 공유로\n쉽게 저장해요.',steps:['링크 붙여넣기 클릭','링크 전송하기','게시물 분석 중','팝업 확인하고 저장하기'],map:{s12:0,s12b:1,s13:2,s14:2,s15:3,s16:3,s17:3}},
    {tag:'popup mate',h:'친구와 관심 팝업을 공유하고\n약속을 잡아요.',steps:['내 팝업 메이트 목록 확인하기','\'달콤한 복숭아\'의 관심 팝업 확인하기','첫번째 팝업 댓글 확인하기','댓글로 약속 잡기'],map:{s08:0,s09:0,s10:1,s11:2}},
    {tag:'review data',h:'방문 전,\n필요한 정보만\n한눈에 확인해요.',steps:['팝업 목록의 첫번째 팝업 확인하기','상세 정보와 후기 확인하기','팝업 저장하기','관심 팝업에서 저장된 팝업 모아보기'],map:{s06:0,s07:1,s08:3}}
  ];
  var pinfo=R.getElementById('pinfo'),FLOW_OF={};
  FLOWS.forEach(function(f,i){
    Object.keys(f.map).forEach(function(k){FLOW_OF[k]=i;});
    var s=document.createElement('div');s.className='slide'+(i?'':' on');
    s.innerHTML='<div class="mono">06 · Prototype · '+f.tag+'</div><h3></h3><div class="cnt"><b>'+(i+1)+'</b> / '+FLOWS.length+'</div><ol class="steps">'+
      f.steps.map(function(t,n){return '<li><i>'+(n+1)+'</i>'+t+'</li>';}).join('')+'</ol><div class="fin"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><span>플로우 완료! 아래 화살표로 다음 플로우를 볼 수 있어요</span></div>';
    s.querySelector('h3').textContent=f.h;pinfo.appendChild(s);
  });
  /* ---------- home filter-chip marquee (behind the shop icon) ---------- */
  function buildChips(Hh){
    var z=document.createElement('div');z.className='chz';z.style.top=(147/Hh*100)+'%';z.style.height=(164/Hh*100)+'%';
    var rows=[{y:17,dir:'r',t:['패션/뷰티','캐릭터','식품/음료','애니메이션'],dur:40},{y:65,dir:'l',t:['무료로 즐길 수 있는 곳','혼자 가기 좋은 곳','선물이 많은 곳'],dur:40},{y:113,dir:'r',t:['친구와 함께','주차하기 편한 곳','체험할 수 있는 곳','늦게까지 하는 곳'],dur:40}];
    rows.forEach(function(r){
      var row=document.createElement('div');row.className='chr';row.style.top=px(r.y);
      var tr=document.createElement('div');tr.className='chk '+(r.dir==='r'?'cr':'cl');tr.style.animationDuration=r.dur+'s';
      var reps=3;
      for(var h=0;h<2;h++){for(var n=0;n<reps;n++){r.t.forEach(function(tx){var c=document.createElement('span');c.textContent=tx;if(h)c.setAttribute('aria-hidden','true');tr.appendChild(c);});}}
      row.appendChild(tr);z.appendChild(row);
    });
    var im=document.createElement('img');im.src='img/chipzone.webp';im.alt='';im.draggable=false;z.appendChild(im);
    return z;
  }

  /* chip rows: same speed on every row (design px per second), measured from real width */
  var CHIPV=12;
  function fitChips(sc){requestAnimationFrame(function(){var k=sc.clientWidth/375;if(!k)return;sc.querySelectorAll('.chk').forEach(function(t){var w=t.scrollWidth/2;if(w>0)t.style.animationDuration=(w/k/CHIPV).toFixed(2)+'s';});});}
  /* ---------- round 5: strips, main carousel, split s06, reviews, checkbox, swipe ---------- */
  function dragify(c,tap){
    var down=false,sx=0,sl=0,moved=false;
    if(tap)c.addEventListener('click',function(){if(!moved)go(tap);});
    c.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=c.scrollLeft;c.classList.add('drag');try{c.setPointerCapture(e.pointerId);}catch(_){}});
    c.addEventListener('pointermove',function(e){if(down){if(Math.abs(e.clientX-sx)>4)moved=true;c.scrollLeft=sl-(e.clientX-sx);}});
    c.addEventListener('scroll',function(){if(!down)moved=true;clearTimeout(c._sn);if(!down&&!c.hasAttribute('data-main')&&!c.classList.contains('cmain'))c._sn=setTimeout(function(){var t0=c.querySelector('.tl'),t1=t0&&t0.nextElementSibling;if(!t0||!t1)return;var st=t1.offsetLeft-t0.offsetLeft,mx=c.scrollWidth-c.clientWidth,tg=Math.min(Math.round(c.scrollLeft/st)*st,mx);if(Math.abs(tg-c.scrollLeft)>1)c.scrollTo({left:tg,behavior:'smooth'});},140);});
    var up=function(){var was=down;down=false;c.classList.remove('drag');if(was&&!c.hasAttribute('data-main')&&!c.classList.contains('cmain')){var t0=c.querySelector('.tl'),t1=t0&&t0.nextElementSibling;if(t0&&t1){var st=t1.offsetLeft-t0.offsetLeft,k=Math.round(c.scrollLeft/st);c.scrollTo({left:k*st,behavior:'smooth'});}}};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  }
  function mkStrip(img,w,y,Hh){
    var c=document.createElement('div');c.className='car';c.style.top=(y/Hh*100)+'%';c.style.height=(190/Hh*100)+'%';
    var t=document.createElement('div');t.className='ct';var im=document.createElement('img');im.src='img/'+img+'.webp';im.alt='';im.draggable=false;im.style.height='100%';im.style.width=(w/3.75)+'cqw';im.style.maxWidth='none';t.appendChild(im);c.appendChild(t);dragify(c);return c;
  }
  /* main carousel cards (s05): text-free images (img/mc*.webp, 548x684 = 274x342pt @2x) + HTML text. dark:1 = dark text on a light image */
  var MAIN=[
    {img:'mc1',t:'껌깡지 팝업스토어 : 더현대',d:'26.06.10 - 26.06.23',a:'서울시 영등포구 더현대 4층',dark:1},
    {img:'mc2',t:'Glow Atelier POP UP',d:'26.06.10 - 26.06.23',a:'서울 성동구 아차산로 18'},
    {img:'mc3',t:'THREAD ROOM in 성수',d:'26.06.11 - 26.06.24',a:'서울시 성동구 아차산로 100'},
    {img:'mc4',t:'STAYFORM × 취향의 온도 in 성수',d:'26.06.12 - 26.06.30',a:'서울시 성동구 7길 2 1층'},
    {img:'mc5',t:'<산타의 선물 공장> 팝업스토어',d:'26.06.12 - 26.06.30',a:'서울시 성동구 연무장3길 13'}
  ];
  function mkMain(Hh){
    var c=document.createElement('div');c.className='car cmain';c.dataset.main='1';c.style.top=(185/Hh*100)+'%';c.style.height=(342/Hh*100)+'%';
    var t=document.createElement('div');t.className='ct';
    MAIN.forEach(function(m){var d=document.createElement('div');d.className='tl';d.style.backgroundImage='url(img/'+m.img+'.webp)';
      var x=document.createElement('div');x.className='tlx'+(m.dark?' dark':'');
      [['b',m.t],['span',m.d],['span',m.a]].forEach(function(p){var e=document.createElement(p[0]);e.textContent=p[1];x.appendChild(e);});
      d.appendChild(x);t.appendChild(d);});
    c.appendChild(t);dragify(c);return c;
  }
  function initMain(sc){var c=sc.querySelector('.cmain');if(c)requestAnimationFrame(function(){c.scrollLeft=572*c.clientWidth/375;});}
  /* page dots: 4x4 gray / 8x4 blue pill, gap 4, follows carousel scroll */
  function mkDots(c,Hh){
    var f=document.createDocumentFragment();
    var cv=document.createElement('div');cv.className='pdcov';cv.style.top=(531/Hh*100)+'%';cv.style.height=(20/Hh*100)+'%';f.appendChild(cv);
    var d=document.createElement('div');d.className='pdots';d.style.top=(534.75/Hh*100)+'%';d.style.height=(12/Hh*100)+'%';
    var n=c.querySelectorAll('.tl').length,is=[];
    for(var j=0;j<n;j++){var i=document.createElement('i');i.style.height=px(4);i.style.width=px(4);i.style.margin='0 '+px(2);d.appendChild(i);is.push(i);}
    function upd(){var pitch=c.clientWidth*0.76267;var k=pitch>0?Math.round(c.scrollLeft/pitch):0;k=Math.max(0,Math.min(n-1,k));is.forEach(function(el,j){var on=j===k;el.classList.toggle('on',on);el.style.width=on?px(8):px(4);});}
    c.addEventListener('scroll',upd,{passive:true});upd();
    f.appendChild(d);return f;
  }
  /* bottom sheet (s11): slide up from bottom, close by drag down or outside tap */
  var shBusy=false;
  function sheetSplit(inn,img,sc){
    var dim=document.createElement('div');dim.className='sh-dim';img.remove();
    var pan=document.createElement('div');pan.className='sh-pan';var si=document.createElement('img');si.src='img/sheet.webp';si.alt='';si.draggable=false;pan.appendChild(si);
    inn.appendChild(dim);inn.appendChild(pan);bindSheet(sc);
  }
  function openSheet(sc){
    shBusy=false;sc.classList.remove('shin');
    var p=sc.querySelector('.sh-pan'),dm=sc.querySelector('.sh-dim');
    if(p){p.style.transform='';p.style.transition='';}if(dm){dm.style.opacity='';dm.style.transition='';}
    void sc.offsetWidth;sc.classList.add('shin');
  }
  function closeSheet(){
    var sc=els.s11;if(!sc||cur!=='s11'||shBusy)return;shBusy=true;
    var p=sc.querySelector('.sh-pan'),dm=sc.querySelector('.sh-dim');
    sc.classList.remove('shin');
    p.style.transition='transform .26s ease-in';dm.style.transition='opacity .26s ease-in';
    p.style.transform='translateY(100%)';dm.style.opacity='0';
    setTimeout(function(){shBusy=false;if(cur==='s11')go('s10');},270);
  }
  function bindSheet(sc){
    var y0=0,dy=0,on=false,mv=false;
    function P(){return sc.querySelector('.sh-pan');}function D(){return sc.querySelector('.sh-dim');}
    sc.addEventListener('pointerdown',function(e){var r=sc.getBoundingClientRect();if(shBusy||e.clientY-r.top<r.height*.56)return;on=true;mv=false;y0=e.clientY;dy=0;});
    window.addEventListener('pointermove',function(e){
      if(!on)return;dy=Math.max(0,e.clientY-y0);if(dy>6)mv=true;if(!mv)return;
      var r=sc.getBoundingClientRect();sc.classList.remove('shin');
      P().style.transition='none';D().style.transition='none';
      P().style.transform='translateY('+dy+'px)';D().style.opacity=String(Math.max(0,1-dy/(r.height*.58)));
    });
    function end(){
      if(!on)return;on=false;if(!mv)return;
      var r=sc.getBoundingClientRect();
      if(dy>r.height*.15){closeSheet();}
      else{P().style.transition='transform .22s cubic-bezier(.2,.8,.2,1)';D().style.transition='opacity .22s';P().style.transform='';D().style.opacity='';}
    }
    window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
  }
  function padImg(inn,img,id,pad){
    var Hh=H[id],T=Hh+pad;inn.style.aspectRatio='375 / '+T;img.style.height=(Hh/T*100)+'%';img.style.position='absolute';img.style.left='0';img.style.top='0';
    var cv=document.createElement('div');cv.className='cover';cv.style.top=((Hh-100)/T*100)+'%';cv.style.height=((100+pad)/T*100)+'%';inn.appendChild(cv);
  }
  function buildS6(inn,url,d){
    var Hh=H.s06,L=490;
    var w=document.createElement('div');w.className='s8w';
    var a=document.createElement('div');a.className='s8a';a.style.height=px(L);a.style.background='url('+url+') 0 0/100cqw auto no-repeat';
    var n=document.createElement('div');n.className='s8n s6n';n.style.height=px(299);
    var cc=mkCar(url,0,['c9','c10'],px(21),'h1','s07');cc.style.height=px(152);n.appendChild(cc);
    var ic=document.createElement('div');ic.className='s8i';ic.style.cssText='left:'+px(304)+';top:'+px(256)+';width:'+px(54)+';height:'+px(26)+';background:url('+url+') -'+px(304)+' -'+px(746)+'/100cqw auto no-repeat';n.appendChild(ic);
    s6star=document.createElement('div');s6star.className='s6s';s6star.style.cssText='left:'+px(307)+';top:'+px(260)+';width:'+px(18.5)+';height:'+px(18.5)+';display:'+(saved?'block':'none');
    s6star.innerHTML='<img src="img/star_on.webp" alt="" draggable="false">';n.appendChild(s6star);
    var tx=document.createElement('div');tx.className='s8t';
    tx.innerHTML='<b style="top:'+px(188)+';font-size:'+px(16)+'">산타의 선물 공장 팝업스토어</b><i style="top:'+px(214)+'">26.06.12 - 26.06.30</i><i style="top:'+px(234)+'">서울시 성동구 연무장3길 13</i><img src="img/santa_chips.webp" alt="" draggable="false" style="position:absolute;left:0;top:'+px(256)+';width:'+px(180)+';height:'+px(26)+';max-width:none">';
    n.appendChild(tx);
    var h0=document.createElement('div');h0.className='hs';h0.style.cssText='left:'+px(12)+';top:'+px(176)+';width:'+px(300)+';height:'+px(110);h0.addEventListener('click',function(){go('s07');});n.appendChild(h0);
    var sh=document.createElement('div');sh.className='hs hint';sh.style.cssText='left:'+px(300)+';top:'+px(252)+';width:'+px(32)+';height:'+px(32);sh.addEventListener('click',function(ev){ev.stopPropagation();setSaved(!saved,true);});n.appendChild(sh);
    var b=document.createElement('div');b.className='s8b';b.style.height=px(Hh-L);b.style.background='url('+url+') 0 -'+px(L)+'/100cqw auto no-repeat';
    var ys=[511.5,809.5,1108.5,1407.5],sets=[['d1','d2'],['c1','c2'],['c3','c4'],['c5','c6']];
    ys.forEach(function(y,i){var c=mkCar(url,y,sets[i],px(y-L),null,'s07');c.style.height=px(152);b.appendChild(c);
      var hh=document.createElement('div');hh.className='hs';hh.style.cssText='left:'+px(12)+';top:'+px(y-L+158)+';width:'+px(300)+';height:'+px(100);hh.addEventListener('click',function(){go('s07');});b.appendChild(hh);});
    b.appendChild(mkCtxt(ys,L,CARDS.s06));
    w.appendChild(a);w.appendChild(n);w.appendChild(b);inn.appendChild(w);
  }
  function buildTopCar(inn,Hh){
    var o=document.createElement('div');
    o.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+(430/Hh*100)+'%;overflow-x:auto;overflow-y:hidden;display:flex;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;z-index:2';
    ['s07_top','s07_g1','s07_g2'].forEach(function(n,i){
      var s=document.createElement('div');s.style.cssText='flex:none;width:100%;height:100%;position:relative;scroll-snap-align:start';
      var im=document.createElement('img');im.src='img/'+n+'.webp';im.alt='';im.draggable=false;im.style.cssText='width:100%;height:100%;object-fit:cover;display:block';s.appendChild(im);
      if(i){var sb=document.createElement('img');sb.src='img/statusbar.webp';sb.alt='';sb.draggable=false;sb.style.cssText='position:absolute;left:0;top:0;width:100%;height:auto;pointer-events:none';s.appendChild(sb);}
      o.appendChild(s);
    });
    o.addEventListener('pointerdown',function(e){e.stopPropagation();});
    dragify(o);inn.appendChild(o);
    var d=document.createElement('div');d.className='pdots';d.style.top=(412.5/Hh*100)+'%';d.style.height=(8/Hh*100)+'%';d.style.zIndex='3';
    var is=[];for(var j=0;j<3;j++){var e=document.createElement('i');e.style.height=px(4);e.style.width=px(4);e.style.margin='0 '+px(2);d.appendChild(e);is.push(e);}
    function upd(){var w=o.clientWidth||1,k=Math.max(0,Math.min(2,Math.round(o.scrollLeft/w)));is.forEach(function(e,j){var on=j===k;e.classList.toggle('on',on);e.style.width=on?px(8):px(4);});}
    o.addEventListener('scroll',upd,{passive:true});upd();inn.appendChild(d);
  }
  var REV=[{im:['r4','r5','r6']},{im:['r1','r2','r3']}];
  function buildRev(inn,Hh){
    REV.forEach(function(r,i){
      var y=1525+i*320;
      var o=document.createElement('div');o.className='rvo';o.style.top=(y/Hh*100)+'%';o.style.height=(124/Hh*100)+'%';
      var c=document.createElement('div');c.className='car rcar';c.style.top='0';c.style.height='100%';
      var t=document.createElement('div');t.className='ct';
      r.im.concat(r.im.slice(0,1)).forEach(function(n){var d=document.createElement('div');d.className='tl';d.style.backgroundImage='url(img/'+n+'.webp)';t.appendChild(d);});
      c.appendChild(t);dragify(c);o.appendChild(c);inn.appendChild(o);
    });
  }
  var chkOn=true,chkEl=null;
  function buildChk(inn,r){chkEl=document.createElement('div');chkEl.className='chkb on';box(chkEl,r);
    chkEl.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" class="cf"/><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="ck"/></svg>';inn.appendChild(chkEl);}
  function toggleChk(){chkOn=!chkOn;chkEl.classList.toggle('on',chkOn);}
  var chk2On=false,chk2El=null;
  function buildChk2(inn,r){chk2El=document.createElement('div');chk2El.className='chkb v';box(chk2El,r);
    chk2El.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" class="cf"/><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="ck"/></svg>';inn.appendChild(chk2El);}
  function toggleChk2(){chk2On=!chk2On;if(chk2El)chk2El.classList.toggle('on',chk2On);}
  function resetChk2(){chk2On=false;if(chk2El)chk2El.classList.remove('on');}
  function resetChk(){chkOn=true;if(chkEl)chkEl.classList.add('on');}
  function bindSwipe(sc,to){
    var sx=0,sy=0,dx=0,act=false,cap=false,pid=null;
    sc.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY;dx=0;act=true;cap=false;pid=e.pointerId;});
    sc.addEventListener('pointermove',function(e){if(!act)return;dx=e.clientX-sx;var dy=e.clientY-sy;
      if(!cap&&dx>10&&Math.abs(dy)<Math.abs(dx)*.6){cap=true;try{sc.setPointerCapture(pid);}catch(_){}}
      if(cap){sc.style.transition='none';sc.style.transform='translateX('+Math.max(0,dx)+'px)';}});
    var end=function(){if(!act)return;act=false;if(!cap)return;sc.style.transition='';var w=sc.clientWidth;
      if(dx>w*.28){sc.style.transform='translateX(110%)';setTimeout(function(){sc.style.transform='';go(to);},230);}else{sc.style.transform='';}};
    sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end);
  }
  function setStep(f,n){setFin(f,false);pinfo.children[f].querySelectorAll('.steps li').forEach(function(li,i){li.className=i<n?'done':(i===n?'now':'');});}
  /* ---------- horizontal carousels (관심 팝업) + star save ---------- */
  var CAR={ys:[197,534,871,1170],sets:[['c1','c2'],['c3','c4'],['c5','c6'],['c7','c8']]};
  var saved=false,starT=null,starEl=null,s8new=null,s8cnt=null,s6star=null;
  function px(v){return (v/3.75).toFixed(3)+'cqw';}
  var CARS={s06:{ys:[511.5,809.5,1108.5,1407.5],sets:[['d1','d2'],['c1','c2'],['c3','c4'],['c5','c6']],tap:'s07'},s10:{ys:[157,456,756,1054],sets:[['d3','d4'],['c3','c4'],['d5','d6'],['c7','c8']]}};
  function mkCar(url,y,set,top,first,tap){
    var c=document.createElement('div');c.className='car';c.style.top=top;
    var t=document.createElement('div');t.className='ct';
    var f=document.createElement('div');f.className='tl';
    if(first){f.style.backgroundImage='url(img/'+first+'.webp)';}
    else{f.style.backgroundImage='url('+url+')';f.style.backgroundSize='100cqw auto';f.style.backgroundPosition='-'+px(20)+' -'+px(y);}
    t.appendChild(f);
    set.forEach(function(n){var d=document.createElement('div');d.className='tl';d.style.backgroundImage='url(img/'+n+'.webp)';t.appendChild(d);});
    c.appendChild(t);
    var down=false,sx=0,sl=0,moved=false;
    if(tap)c.addEventListener('click',function(){if(!moved)go(tap);});
    c.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=c.scrollLeft;c.classList.add('drag');try{c.setPointerCapture(e.pointerId);}catch(_){}});
    c.addEventListener('pointermove',function(e){if(down){if(Math.abs(e.clientX-sx)>4)moved=true;c.scrollLeft=sl-(e.clientX-sx);}});
    c.addEventListener('scroll',function(){if(!down)moved=true;clearTimeout(c._sn);if(!down&&!c.hasAttribute('data-main')&&!c.classList.contains('cmain'))c._sn=setTimeout(function(){var t0=c.querySelector('.tl'),t1=t0&&t0.nextElementSibling;if(!t0||!t1)return;var st=t1.offsetLeft-t0.offsetLeft,mx=c.scrollWidth-c.clientWidth,tg=Math.min(Math.round(c.scrollLeft/st)*st,mx);if(Math.abs(tg-c.scrollLeft)>1)c.scrollTo({left:tg,behavior:'smooth'});},140);});
    var up=function(){var was=down;down=false;c.classList.remove('drag');if(was&&!c.hasAttribute('data-main')&&!c.classList.contains('cmain')){var t0=c.querySelector('.tl'),t1=t0&&t0.nextElementSibling;if(t0&&t1){var st=t1.offsetLeft-t0.offsetLeft,k=Math.round(c.scrollLeft/st);c.scrollTo({left:k*st,behavior:'smooth'});}}};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
    return c;
  }
  var CARDS={
    s08:[['껌깡지 팝업스토어 : 더현대','26.06.10 - 26.06.23','서울시 영등포구 더현대 4층'],['THREAD ROOM in 성수','26.06.11 - 26.06.24','서울시 성동구 아차산로 100'],['Love Letter Popup','26.04.16 - 26.06.16','서울시 마포구 AK플라자 홍대'],['STAYFORM × 취향의 온도 in 성수','26.06.12 - 26.06.30','서울시 성동구 연무장3길 13']],
    s10:[['제나의 소금빵 가게 X 더현대 팝업','26.06.14 - 26.07.14','서울시 영등포구 더현대 지하 1층'],['THREAD ROOM in 성수','26.06.11 - 26.06.24','서울시 성동구 아차산로 100'],['LUMINA : NEXT STAGE','26.05.15 - 26.06.15','서울시 마포구 AK플라자 홍대'],['STAYFORM × 취향의 온도 in 성수','26.06.12 - 26.06.30','서울시 성동구 연무장3길 13']],
    s06:[['Glow Atelier POP UP','26.06.10 - 26.06.23','서울시 성동구 아차산로 18'],['껌깡지 팝업스토어 : 더현대','26.06.10 - 26.06.23','서울시 영등포구 더현대 4층'],['THREAD ROOM in 성수','26.06.11 - 26.06.24','서울시 성동구 아차산로 100'],['Love Letter Popup','26.04.16 - 26.06.16','서울시 마포구 AK플라자 홍대']]
  };
  CARDS.s17=CARDS.s08;
  function mkCtxt(ys,off,cards){
    var L=document.createElement('div');L.className='ctxt';
    ys.forEach(function(c,i){var t=cards[i],r=c-off;
      var m=document.createElement('div');m.className='cmask';m.style.cssText='left:'+px(14)+';top:'+px(r+162)+';width:'+px(286)+';height:'+px(72);L.appendChild(m);
      var x=document.createElement('div');x.className='s8t';
      x.innerHTML='<b style="top:'+px(r+167)+';font-size:'+px(16)+'">'+t[0]+'</b><i style="top:'+px(r+193)+'">'+t[1]+'</i><i style="top:'+px(r+213)+'">'+t[2]+'</i>';L.appendChild(x);});
    if(cards===CARDS.s10){var q=ys[0]-off,mm=document.createElement('div');mm.className='cmask';mm.style.cssText='left:'+px(346)+';top:'+px(q+239)+';width:'+px(14)+';height:'+px(18);L.appendChild(mm);var qx=document.createElement('div');qx.className='s8t';qx.innerHTML='<i style="left:'+px(347)+';top:'+px(q+240)+';font-size:'+px(13)+'">2</i>';L.appendChild(qx);}if(cards===CARDS.s08){[[496,45,196,'#E7F8FF','#3AA8D8','달콤한 복숭아님도 이 팝업에 관심있어요!'],[833,45,108,'#FFD8DE','#D93A5E','이 팝업은 곧 종료돼요']].forEach(function(p){
      var r=p[0]-off;
      var m=document.createElement('div');m.className='cmask';m.style.cssText='left:'+px(p[1]-1)+';top:'+px(r+2)+';width:'+px(p[2]+2)+';height:'+px(18)+';background:'+p[3];L.appendChild(m);
      var x=document.createElement('div');x.className='s8t';
      x.innerHTML='<i style="left:'+px(p[1])+';top:'+px(r+3.5)+';font-size:'+px(11)+';line-height:'+px(15)+';color:'+p[4]+';white-space:nowrap">'+p[5]+'</i>';L.appendChild(x);});}
    return L;
  }
  function glowCard(){
    var url='img/s06.webp',n=document.createElement('div');n.className='s8n s6n';n.style.height=px(299);n.style.display='block';
    n.style.background='linear-gradient(#fff,#fff) 0 '+px(20)+'/100% '+px(157)+' no-repeat,url('+url+') 0 -'+px(490)+'/100cqw auto no-repeat';
    var c=mkCar(url,511.5,['d1','d2'],px(21.5),'g1',null);c.style.height=px(152);n.appendChild(c);
    var m=document.createElement('div');m.className='cmask';m.style.cssText='left:'+px(296)+';top:'+px(246)+';width:'+px(66)+';height:'+px(42);n.appendChild(m);
    var ic=document.createElement('div');ic.className='s8i';ic.style.cssText='left:'+px(304)+';top:'+px(186)+';width:'+px(54)+';height:'+px(26)+';background:url(img/s17.webp) -'+px(304)+' -'+px(362)+'/100cqw auto no-repeat';n.appendChild(ic);
    var cm=document.createElement('div');cm.className='s8i';cm.style.cssText='left:'+px(324)+';top:'+px(257)+';width:'+px(22)+';height:'+px(22)+';background:url(img/s17.webp) -'+px(324)+' -'+px(433)+'/100cqw auto no-repeat';n.appendChild(cm);
    n.appendChild(mkCtxt([511.5],490,[CARDS.s06[0]]));
    var tx=document.createElement('div');tx.className='s8t';tx.innerHTML='<i style="top:'+px(261)+';left:'+px(347)+';font-size:'+px(13)+'">0</i>';n.appendChild(tx);
    return n;
  }
  function buildS8(inn,url,kind){
    var w=document.createElement('div');w.className='s8w';
    var a=document.createElement('div');a.className='s8a';a.style.height=px(176);a.style.background='url('+url+') 0 0/100cqw auto no-repeat';
    var cn=document.createElement('span');cn.className='s8c';cn.textContent='총 8개';a.appendChild(cn);if(kind==='g'){cn.style.display='block';}else{s8cnt=cn;}
    var mh=document.createElement('div');mh.className='hs hint';mh.style.cssText='left:'+px(212)+';top:'+px(136)+';width:'+px(150)+';height:'+px(36);mh.addEventListener('click',function(){go('s09');});if(kind!=='g')a.appendChild(mh);
    var n=document.createElement('div');n.className='s8n';n.style.height=px(299);
    n.appendChild(mkCar(url,0,['c9','c10'],px(21),'h1'));n.lastChild.style.height=px(152);
    var ic=document.createElement('div');ic.className='s8i';ic.style.cssText='left:'+px(304)+';top:'+px(186)+';width:'+px(54)+';height:'+px(26)+';background:url('+url+') -'+px(304)+' -'+px(362)+'/100cqw auto no-repeat';n.appendChild(ic);
    var cm=document.createElement('div');cm.className='s8i';cm.style.cssText='left:'+px(324)+';top:'+px(257)+';width:'+px(22)+';height:'+px(22)+';background:url('+url+') -'+px(324)+' -'+px(433)+'/100cqw auto no-repeat';n.appendChild(cm);
    var tx=document.createElement('div');tx.className='s8t';tx.innerHTML='<b style="top:'+px(188)+';font-size:'+px(16)+'">산타의 선물 공장 팝업스토어</b><i style="top:'+px(214)+'">26.06.12 - 26.06.30</i><i style="top:'+px(234)+'">서울시 성동구 연무장3길 13</i><img src="img/santa_chips.webp" alt="" draggable="false" style="position:absolute;left:0;top:'+px(256)+';width:'+px(180)+';height:'+px(26)+';max-width:none"><i style="top:'+px(261)+';left:'+px(347)+';font-size:'+px(13)+'">0</i>';
    n.appendChild(tx);if(kind==='g'){n=glowCard();}else{s8new=n;}
    var b=document.createElement('div');b.className='s8b';b.style.height=px((kind==='g'?H.s17:H.s08)-176);b.style.background='url('+url+') 0 -'+px(176)+'/100cqw auto no-repeat';
    CAR.ys.forEach(function(y,i){var c=mkCar(url,y,CAR.sets[i],px(y-176));c.style.height=px(152);b.appendChild(c);});
    b.appendChild(mkCtxt(CAR.ys,176,CARDS.s08));
    w.appendChild(a);w.appendChild(n);w.appendChild(b);inn.appendChild(w);
  }
  /* ---------- link-input chat screen (s12b): greeting bubble scales in, URL bubble rises from the input bar ---------- */
  var chatSt={busy:false},chatCss=false;
  function buildChatOld(inn){
    if(!chatCss){chatCss=true;var st=document.createElement('style');
      st.textContent='.in img.cl-o{position:absolute!important;pointer-events:none;max-width:none!important;margin:0}.in img.cl-b{left:0;top:0;width:100%!important;height:100%!important;opacity:0;transition:opacity .16s linear}.in img.cl-g{left:'+(20/3.75)+'%;top:'+(165/8.12)+'%;width:'+(216/3.75)+'%;height:'+(84/8.12)+'%;transform:scale(0);transform-origin:top left}.in img.cl-g.play{animation:clzoom .5s cubic-bezier(.2,.9,.25,1) .3s both}.in img.cl-u{left:'+(85/3.75)+'%;top:'+(269/8.12)+'%;width:'+(270/3.75)+'%;height:'+(44/8.12)+'%;opacity:0}.in img.cl-u.play{animation:clrise .6s cubic-bezier(.2,.8,.2,1) both}@keyframes clzoom{from{transform:scale(0)}to{transform:scale(1)}}@keyframes clrise{0%{opacity:0;transform:translateY('+(201/3.75)+'cqw) scale(.96)}25%{opacity:1}100%{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.in img.cl-g.play,.in img.cl-u.play{animation-duration:.01s;animation-delay:0s}}';
      R.appendChild(st);}
    function mk(cls,src){var i=document.createElement('img');i.src='img/'+src+'.webp';i.alt='';i.draggable=false;i.className='cl-o '+cls;return i;}
    inn.appendChild(mk('cl-b','s12b_b'));inn.appendChild(mk('cl-g','s12b_greet'));inn.appendChild(mk('cl-u','s12b_url'));
  }
  function chatEnterOld(sc){
    chatSt.busy=false;
    var b=sc.querySelector('.cl-b'),g=sc.querySelector('.cl-g'),u=sc.querySelector('.cl-u');if(!b)return;
    b.style.transition='none';b.style.opacity='0';u.classList.remove('play');g.classList.remove('play');void sc.offsetWidth;b.style.transition='';g.classList.add('play');
  }
  function sendLinkOld(){
    var sc=els.s12b;if(!sc||cur!=='s12b'||chatSt.busy)return;chatSt.busy=true;
    var b=sc.querySelector('.cl-b'),u=sc.querySelector('.cl-u');
    b.style.opacity='1';u.classList.remove('play');void u.offsetWidth;u.classList.add('play');
    clearTimeout(timer);timer=setTimeout(function(){go('s13');},reduce?500:1500);
  }
  function buildStar(inn,r){
    var box0=document.createElement('div');box0.className='stbox';box(box0,r);
    box0.innerHTML='<img src="img/star_on.webp" alt="" draggable="false">';
    var hs=document.createElement('div');hs.className='hs hint';box(hs,r);
    hs.addEventListener('click',function(ev){ev.stopPropagation();setSaved(!saved,true);});
    inn.appendChild(box0);inn.appendChild(hs);starEl=box0;
  }
  function updateSaved(){if(s6star)s6star.style.display=saved?'block':'none';if(s8new)s8new.style.display=saved?'block':'none';if(s8cnt)s8cnt.style.display=saved?'block':'none';}
  function setSaved(v,fromClick){
    saved=v;clearTimeout(starT);
    if(starEl)starEl.classList.toggle('on',v);
    updateSaved();
    if(!fromClick)return;
    if(v){say('관심 팝업에 저장됐어요');setStep(3,2);}
    else{say('관심 팝업에서 삭제됐어요');setStep(3,1);}
  }
  function nudge(sc){
    if(reduce||sc===els.s17)return;var c=sc.querySelector('.car:not([data-main])');if(!c)return;
    setTimeout(function(){c.scrollTo({left:56*rs(),behavior:'smooth'});setTimeout(function(){c.scrollTo({left:0,behavior:'smooth'});},900);},700);
  }
  function markSteps(id){
    var f=(FLOWS[sect]&&FLOWS[sect].map[id]!=null)?sect:FLOW_OF[id];if(f==null)return;var n=FLOWS[f].map[id];if(f===3&&id==='s06'&&saved)n=2;
    var fin=(id===FIN[f]&&f===sect);
    pinfo.children[f].querySelectorAll('.steps li').forEach(function(li,i){li.className=(i<n||(fin&&i===n))?'done':(i===n?'now':'');});
    setFin(f,fin);
  }
  var FIN={0:'s05',1:'s17',3:'s08'};
  function setFin(f,on){
    if(on&&pinfo.children[f])pinfo.children[f].querySelectorAll('.steps li').forEach(function(li){li.className='done';});
    [].forEach.call(pinfo.children,function(s,i){s.classList.toggle('isfin',on&&i===f);});
    var nb=R.getElementById('next');if(nb)nb.classList.toggle('pulse',!!on);
    finOn=!!on;zring();
  }
  var finOn=false;
  function zring(){
    if(!zm)return;var b=zm.querySelector('[data-a="n"]');if(!b)return;
    var W=b.offsetWidth,Hh=b.offsetHeight,s=b.querySelector('.zring');
    if(!s){s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','zring');s.innerHTML='<path pathLength="1"></path>';b.appendChild(s);}
    s.setAttribute('width',W);s.setAttribute('height',Hh);s.setAttribute('viewBox','0 0 '+W+' '+Hh);
    var x=.75,y=.75,w=W-1.5,hh=Hh-1.5,rr=hh/2;
    s.firstChild.setAttribute('d','M'+(x+w/2)+' '+y+'H'+(x+w-rr)+'A'+rr+' '+rr+' 0 0 1 '+(x+w-rr)+' '+(y+hh)+'H'+(x+rr)+'A'+rr+' '+rr+' 0 0 1 '+(x+rr)+' '+y+'H'+(x+w/2));
    b.classList.toggle('fin',finOn);
  }

  /* ---------- share-to-save illustrations (progress bar, jumping dots, moving lens, scrolling list) ---------- */
  function mag(x,y,id){return '<g class="mg"><g transform="translate('+x+','+y+')"><circle cx="40" cy="40" r="35.5" fill="url(#'+id+')"/><circle cx="40" cy="40" r="35.5" fill="none" stroke="#B8CAD1" stroke-width="9"/><path d="M68 68L94 93" stroke="#B8CAD1" stroke-width="13" stroke-linecap="round"/></g></g>';}
  function lens(id){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".94"/><stop offset="1" stop-color="#E4F4FC" stop-opacity=".9"/></linearGradient>';}
  var ZONES={
    z13:function(){
      var z=document.createElement('div');z.className='zone';
      var L='#F0E1F3';
      z.innerHTML='<div class="zl">0% 진행 중</div><div class="zt"><i class="zf"></i></div>'+
        '<svg viewBox="0 0 375 354" aria-hidden="true"><defs><filter id="sh13" x="-25%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#7864A0" flood-opacity=".11"/></filter>'+lens('lg13')+'</defs>'+
        '<rect x="116" y="140" width="142" height="175" rx="14" fill="#fff" filter="url(#sh13)"/>'+
        '<circle cx="139.5" cy="163.5" r="10" fill="'+L+'"/><rect x="157" y="159" width="47" height="9" rx="4.5" fill="'+L+'"/>'+
        '<rect x="129.5" y="181" width="118" height="93" rx="10" fill="'+L+'"/><rect x="129.5" y="282.5" width="47" height="8" rx="4" fill="'+L+'"/>'+
        '<rect x="129.5" y="294.5" width="12" height="7" rx="3.5" fill="'+L+'"/><rect x="145" y="294.5" width="12" height="7" rx="3.5" fill="'+L+'"/>'+
        '<g><rect x="51" y="97" width="59" height="37" rx="18.5" fill="#86D9FB"/><circle cx="89" cy="138" r="5.5" fill="#86D9FB"/><circle cx="97.5" cy="146" r="3.3" fill="#86D9FB"/>'+
        '<circle class="jd d1" cx="70.5" cy="116.5" r="3.4" fill="#fff"/><circle class="jd d2" cx="80.5" cy="116.5" r="3.4" fill="#fff"/><circle class="jd d3" cx="90.5" cy="116.5" r="3.4" fill="#fff"/></g>'+
        mag(216,209,'lg13')+'</svg>';
      return z;
    },
    z14:function(){
      var z=document.createElement('div');z.className='zone';
      var cs=['a','b','c','a','b','c'].map(function(c){return '<div class="lc '+c+'"><i class="th"></i><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><i class="ck"></i></div>';}).join('');
      z.innerHTML='<div class="zl">50% 진행 중</div><div class="zt"><i class="zf"></i></div><div class="lst">'+cs+'</div>'+
        '<svg viewBox="0 0 375 354" aria-hidden="true"><defs>'+lens('lg14')+'</defs>'+mag(209,202,'lg14')+'</svg>';
      return z;
    }
  };
  function runProgress(sc,from,to,ms){
    var f=sc.querySelector('.zf'),p=sc.querySelector('.zp,.zl');if(!f||!p)return;
    cancelAnimationFrame(sc._raf);
    function set(v){f.style.width=v+'%';p.textContent=Math.round(v)+'% 진행 중';}
    if(reduce){set(to);return;}
    var t0=performance.now();set(from);
    (function step(t){var k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;set(from+(to-from)*e);if(k<1)sc._raf=requestAnimationFrame(step);})(t0);
  }
  var listRaf=0;
  function stopList(){cancelAnimationFrame(listRaf);}
  function startList(sc){
    var cards=[].slice.call(sc.querySelectorAll('.lc')),P=64,L=P*cards.length,t0=performance.now();
    function lay(t){
      cards.forEach(function(c,i){
        var d=(((i*P-t)%L)+L)%L;if(d>L/2)d-=L;var a=Math.abs(d);
        var s=1+.14*Math.max(0,1-a/P),o=a<1.6*P?1:Math.max(0,1-(a-1.6*P)/(.9*P));
        c.style.transform='translateY('+d.toFixed(2)+'px) scale('+s.toFixed(3)+')';c.style.opacity=o.toFixed(2);c.style.zIndex=Math.round(100-a);
      });
    }
    lay(0);if(reduce)return;
    (function tick(now){lay(((now-t0)/1000*56)%L);listRaf=requestAnimationFrame(tick);})(t0);
  }

  Object.keys(SC).forEach(build);
  R.getElementById('next').addEventListener('click',function(){apStop();section(sect+1);});
  R.getElementById('prev').addEventListener('click',function(){apStop();section(sect-1);});
  R.getElementById('reset').addEventListener('click',function(){apStop();section(sect);});
  /* ---------- autoplay ---------- */
  var apBtn=R.getElementById('auto'),tapFx=document.createElement('div');tapFx.className='tapfx';screen.appendChild(tapFx);
  var ap=false,apTm=null,apGen=0;
  function apStop(){ap=false;apGen++;clearTimeout(apTm);apBtn.classList.remove('on');apBtn.textContent='자동 재생하기';}
  function later(g,ms,f){apTm=setTimeout(function(){if(g===apGen&&ap)f();},ms);}
  function tapAt(el,g,cb){
    var sr=screen.getBoundingClientRect(),r=el.getBoundingClientRect();
    tapFx.style.left=(r.left+r.width/2-sr.left)+'px';tapFx.style.top=(r.top+r.height/2-sr.top)+'px';
    tapFx.classList.remove('go');void tapFx.offsetWidth;tapFx.classList.add('go');
    later(g,420,function(){el.click();cb();});
  }
  function hsK(id,k){var r=SC[id].hs[k].r,L=r[0]*100,T=r[1]*100,f=null;els[id].querySelectorAll('.hs').forEach(function(h){if(Math.abs(parseFloat(h.style.left)-L)<.05&&Math.abs(parseFloat(h.style.top)-T)<.05)f=h;});return f;}
  function chipK(k){return els.s03.querySelectorAll('.chipsel + .hs')[k];}
  var AP=[
    [{d:1300,tap:function(){return hsK('s02',0);}},{d:1500,tap:function(){return chipK(0);}},{d:650,tap:function(){return chipK(2);}},{d:650,tap:function(){return chipK(4);}},{d:900,tap:function(){return els.s03.querySelector('[data-cta]');}},{d:1700,tap:function(){return hsK('s04',1);}}],
    [{d:1300,tap:function(){return hsK('s12',0);}},{d:2000,tap:function(){return hsK('s12b',0);}},{d:300,wait:'s15'},{d:1400,tap:function(){return hsK('s15',0);}},{d:1500,tap:function(){return hsK('s16',0);}},{d:1300,tap:function(){return hsK('s16',1);}}],
    [{d:1300,tap:function(){return els.s08.querySelector('.s8a .hs.hint');}},{d:1500,tap:function(){return hsK('s09',1);}},{d:1500,tap:function(){return hsK('s10',0);}},{d:1700,tap:function(){return hsK('s11',0);}}],
    [{d:1300,tap:function(){return els.s06.querySelector('.s6n .hs');}},{d:2000,tap:function(){return els.s07.querySelector('.stbox + .hs');}},{d:1700,fn:function(){go('s06');}},{d:1600,tap:function(){return els.s06_b.querySelectorAll('.hs')[1];}}]
  ];
  function apRun(list,i,g){
    if(i>=list.length){later(g,3200,function(){if(sect<FLOWS.length-1){section(sect+1);apRun(AP[sect],0,g);}else apStop();});return;}
    var st=list[i];
    later(g,st.d,function(){
      var nx=function(){apRun(list,i+1,g);};
      if(st.wait){(function poll(){if(cur===st.wait)nx();else later(g,200,poll);})();}
      else if(st.tap){var el=st.tap();if(el)tapAt(el,g,nx);else nx();}
      else{st.fn();nx();}
    });
  }
  apBtn.addEventListener('click',function(){
    if(ap){apStop();return;}
    section(sect);ap=true;apGen++;apBtn.classList.add('on');apBtn.textContent='자동 재생 멈추기';apRun(AP[sect],0,apGen);
  });
  screen.addEventListener('pointerdown',function(){if(ap)apStop();},true);
  var stage=R.getElementById('pstage');
  /* site scale from css/style.css (html font-size / 16): 1 on mobile, .8 on desktop.
     --k is computed as if the page were zoomed by s, then multiplied by s, so the phone shrinks with the rest of the page. */
  function rs(){return parseFloat(getComputedStyle(document.documentElement).fontSize)/16||1;}
  function fit(){var s=rs(),k=s*Math.max(.62,Math.min(1,(window.innerHeight/s-215)/(812+24)));stage.style.setProperty('--k',k);}
  fit();window.addEventListener('resize',fit);
  var zoomB=R.getElementById('zoom'),zm=null,phoneEl=R.querySelector('.phone'),phoneHome=phoneEl.parentNode;
  function zfit(){if(!zm)return;var s=rs(),k=s*Math.max(.7,Math.min(1.5,(window.innerHeight/s-130)/836));zm.style.setProperty('--k',k);
    var W=window.innerWidth,Hh=window.innerHeight,dim=zm.querySelector('.zdim'),pi=R.querySelector('.pinfo').getBoundingClientRect();
    var x0=Math.max(0,pi.left-20),x1=pi.right+16*s,y0=Math.max(0,pi.top-16),y1=Math.min(Hh,pi.bottom+16);
    dim.style.clipPath='';
    if(W-x1>=375*k+110*s&&pi.bottom>0&&pi.top<Hh){zm.style.paddingLeft=x1+'px';}
    else{zm.style.paddingLeft='';}}
  function zoomClose(){if(!zm)return;phoneHome.insertBefore(phoneEl,zoomB.nextSibling);zm.remove();zm=null;fit();window.removeEventListener('keydown',zkey);window.removeEventListener('resize',zfit);window.removeEventListener('scroll',zfit);}
  function zkey(e){if(e.key==='Escape')zoomClose();}
  zoomB.addEventListener('click',function(){
    if(zm)return;zm=document.createElement('div');zm.className='zmodal'+(stage.classList.contains('hide-hint')?' hide-hint':'');
    zm.innerHTML='<div class="zdim"></div><button class="zx" aria-label="닫기">✕</button><div class="zbox"></div><div class="zctl"><button data-a="p">‹ 이전</button><button data-a="r">처음 화면으로</button><button data-a="n">다음 ›</button></div>';
    zm.querySelector('.zbox').appendChild(phoneEl);R.appendChild(zm);zfit();zring();
    zm.addEventListener('click',function(e){var a=e.target.getAttribute&&e.target.getAttribute('data-a');if(e.target===zm||e.target.classList.contains('zx')||e.target.classList.contains('zdim')||e.target.classList.contains('zbox'))zoomClose();else if(a==='p')section(sect-1);else if(a==='n')section(sect+1);else if(a==='r')section(sect);});
    window.addEventListener('keydown',zkey);window.addEventListener('resize',zfit);window.addEventListener('scroll',zfit,{passive:true});
  });
  section(0);

  /* ---------- review marquee: repeat each row 3x for a seamless loop ---------- */
  R.querySelectorAll('[data-set]').forEach(function(row){
    var kids=[].slice.call(row.children);
    for(var n=0;n<2;n++){kids.forEach(function(k){var c=k.cloneNode(true);c.setAttribute('aria-hidden','true');row.appendChild(c);});}
  });

  /* ---------- marquee: stretch edge to edge from the content column ---------- */
  var bleed=R.getElementById('bleed');
  function fitBleed(){bleed.style.width='auto';var l=bleed.getBoundingClientRect().left;bleed.style.width=(document.documentElement.clientWidth-l)+'px';}
  fitBleed();window.addEventListener('resize',fitBleed);window.addEventListener('load',fitBleed);

  /* ---------- index rail scroll spy ---------- */
  var links=[].slice.call(R.querySelectorAll('#rail a'));
  var secs=links.map(function(a){return R.getElementById(a.getAttribute('data-t'));});
  function spy(){var y=window.scrollY+window.innerHeight*.35,idx=-1;secs.forEach(function(s,i){if(s.getBoundingClientRect().top+window.scrollY<=y)idx=i;});links.forEach(function(a,i){a.classList.toggle('on',i===Math.max(idx,0));});}
  window.addEventListener('scroll',spy,{passive:true});spy();

  /* ---------- banner rise, reveal, theme mirror, show hook ---------- */
  var bn=R.getElementById('bn');
  function play(){bn.classList.remove('play');void bn.offsetWidth;bn.classList.add('play');}
  R.querySelectorAll('#rail a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=R.getElementById(a.getAttribute('data-t'));if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});});});
  if(!reduce&&'IntersectionObserver' in window){
    R.getElementById('ppRoot').classList.add('js');
    var tg=[];
    function tag(c,d){c.classList.add('rvl');c.style.setProperty('--d',d+'s');tg.push(c);}
    R.querySelectorAll('section.sec').forEach(function(s){[].slice.call(s.children).forEach(function(c,i){
      if(c.classList.contains('row3')||c.classList.contains('photos')){[].slice.call(c.children).forEach(function(k,n){tag(k,.1+n*.1);});}
      else tag(c,i*.1);
    });});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -8% 0px'});
    tg.forEach(function(t){io.observe(t);});
  }
  var host=document.getElementById('ppHost');
  function mirror(){var e=document.documentElement.getAttribute('data-eff')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');host.setAttribute('data-eff',e);}
  mirror();new MutationObserver(mirror).observe(document.documentElement,{attributes:true,attributeFilter:['data-eff','data-theme']});
  function onShow(){
    if(location.hash!=='#poppin'){stopList();clearTimeout(timer);return;}
    fitBleed();fit();play();section(0);
  }
  window.addEventListener('hashchange',function(){setTimeout(onShow,30);});
  window.addEventListener('load',onShow);onShow();
})();
