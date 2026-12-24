/* nina moore · Territories of Being motion. progressive only: the page reads fully without this file.
   1. the hero arrives (title lines rise, the river develops) and eases away on scroll
   2. contour ground drifts slower than the page (hero, band)
   3. the route draws itself with scroll; a marker walks it and the weeks light as it passes
   4. the band photo drifts in its frame; its line rises word by word
   5. the legend: corner marks close, the scale bar fills block by block
   one rAF per scroll, transform / opacity / stroke-dashoffset writes only.
   prefers-reduced-motion: everything is shown at rest, fully drawn. */
(function(){
  var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc=document.documentElement;
  var hero=document.querySelector('.tb-hero');

  // ---------- reveals that fire once ----------
  var once=[].slice.call(document.querySelectorAll('[data-tb-in]'));
  // band line: one span per word
  var say=document.querySelector('.tb-band__say p');
  if(say&&!reduced){
    var i=0;say.setAttribute('aria-label',say.textContent);
    say.innerHTML=say.textContent.trim().split(/\s+/).map(function(w){return '<span class="tb-w" aria-hidden="true" style="--i:'+(i++)+'"><span>'+w+'</span></span>'}).join(' ');
  }

  if(reduced||!('IntersectionObserver' in window)){
    doc.classList.add('tb-still');once.forEach(function(e){e.classList.add('in')});
    if(hero)hero.classList.add('tb-on');
    return;
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -15% 0px'});
  once.forEach(function(e){io.observe(e)});
  if(hero)requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('tb-on')})});

  // ---------- scroll-linked ----------
  var heroPh=hero&&hero.querySelector('.tb-hero__ph'),heroHead=hero&&hero.querySelector('.tb-hero__head'),heroCt=hero&&hero.querySelector('.tb-contours');
  var band=document.querySelector('.tb-band'),bandImg=band&&band.querySelector('.tb-band__fig img'),bandCt=band&&band.querySelector('.tb-contours');

  // routes: two drawings (wide / tall), only the visible one is driven
  var routes=[].slice.call(document.querySelectorAll('.tb-route__svg')).map(function(svg){
    var p=svg.querySelector('.r-path'),L=p.getTotalLength();
    var mk=document.createElementNS('http://www.w3.org/2000/svg','g');mk.setAttribute('class','r-mark');
    mk.innerHTML='<circle class="r-halo" r="13"/><circle class="r-here" r="5"/>';svg.appendChild(mk);
    // where along the line each week sits (nearest sampled length)
    var samples=[],N=400;for(var k=0;k<=N;k++){var pt=p.getPointAtLength(L*k/N);samples.push([pt.x,pt.y,k/N])}
    var nums=svg.querySelectorAll('.r-n');
    var dots=[].slice.call(svg.querySelectorAll('.r-dot')).map(function(d,i){
      var x=+d.getAttribute('cx'),y=+d.getAttribute('cy'),best=1e9,f=0;
      samples.forEach(function(s){var dd=(s[0]-x)*(s[0]-x)+(s[1]-y)*(s[1]-y);if(dd<best){best=dd;f=s[2]}});
      return {d:d,n:nums[i],f:f,on:false};
    });
    // start / middle / end furniture: each lights when the line reaches the nearest of the three
    var P0=p.getPointAtLength(0),P1=p.getPointAtLength(L),PM=p.getPointAtLength(L/2);
    var ends=[].slice.call(svg.querySelectorAll('.r-node,.r-cap,.r-lab')).map(function(e){
      var cx=+(e.getAttribute('cx')||e.getAttribute('x')),cy=+(e.getAttribute('cy')||e.getAttribute('y'));
      function dist(P){return (P.x-cx)*(P.x-cx)+(P.y-cy)*(P.y-cy)}
      var d0=dist(P0),d1=dist(P1),dm=dist(PM);
      return {e:e,at:d0<=d1&&d0<=dm?0.001:(dm<d1?.5:.985)};
    });
    return {svg:svg,p:p,L:L,mk:mk,dots:dots,ends:ends,last:-1};
  });
  doc.classList.add('tb-live');

  var vh=innerHeight,queued=false;
  function clamp(v){return v<0?0:v>1?1:v}
  function frame(){
    queued=false;var y=pageYOffset;
    // hero eases away
    if(hero){
      var hh=hero.offsetHeight;
      if(y<hh+200){
        var t=clamp(y/hh);
        if(heroPh&&innerWidth>=900)heroPh.style.transform='translate3d(0,'+(y*.22).toFixed(1)+'px,0)';
        if(heroCt)heroCt.style.transform='translate3d(0,'+(y*-.08).toFixed(1)+'px,0)';
        if(heroHead){heroHead.style.transform='translate3d(0,'+(y*-.1).toFixed(1)+'px,0)';heroHead.style.opacity=(1-t*1.1).toFixed(3)}
      }
    }
    // band drift
    if(band){
      var r=band.getBoundingClientRect();
      if(r.bottom>-50&&r.top<vh+50){
        var k=((r.top+r.height/2)-vh/2)/vh;
        if(bandImg)bandImg.style.transform='translate3d(0,'+(k*-7).toFixed(2)+'%,0) scale(1.14)';
        if(bandCt)bandCt.style.transform='translate3d(0,'+(k*40).toFixed(1)+'px,0)';
      }
    }
    // the route
    routes.forEach(function(R){
      var b=R.svg.getBoundingClientRect();if(!b.width)return;
      if(b.bottom<-100||b.top>vh+100){if(R.last<0)return}
      var f=clamp((vh*.78-b.top)/Math.max(b.height,vh*.42));
      if(Math.abs(f-R.last)<.0015)return;R.last=f;
      R.p.style.strokeDashoffset=(1000*(1-f)).toFixed(1);
      var pt=R.p.getPointAtLength(R.L*f);
      R.mk.setAttribute('transform','translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')');
      R.mk.style.opacity=f>0.004&&f<.996?1:0;
      R.dots.forEach(function(D){var on=f>=D.f-.002;if(on!==D.on){D.on=on;D.d.classList.toggle('on',on);if(D.n)D.n.classList.toggle('on',on)}});
      R.ends.forEach(function(E){E.e.classList.toggle('on',f>=E.at)});
    });
  }
  function q(){if(!queued){queued=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',q,{passive:true});
  addEventListener('resize',function(){vh=innerHeight;routes.forEach(function(R){R.L=R.p.getTotalLength();R.last=-1});q()});
  frame();
})();
