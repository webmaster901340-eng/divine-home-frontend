// New Year 2027 opening (home page, once per visitor) and light site-wide effect.
// Loaded by index.html only until 7 Jan 2027 (IST). To remove: delete this file and the "New Year 2027" block in index.html.
(function(){
var CSS=`#amb{position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none}

/* ---------- New Year opening ---------- */
#ny{position:fixed;inset:0;z-index:9999;overflow:hidden;color:#fff6e2;perspective:1800px;font-family:"Instrument Sans",sans-serif;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none}
#ny[hidden]{display:none}
#ny .door{position:absolute;top:0;width:50.1%;height:100%;overflow:hidden;background:linear-gradient(180deg,#12091a 0%,#240c20 45%,#1a0b1f 100%);transition:transform 1.3s cubic-bezier(.65,0,.2,1),filter 1.3s}
#ny .l{left:0;transform-origin:0 50%}
#ny .r{right:0;transform-origin:100% 50%}
#ny .door img{position:absolute;bottom:0;width:100vw;max-width:none;height:62%;object-fit:cover;object-position:50% 58%;-webkit-mask:linear-gradient(transparent 6%,#0003 30%,#000 56%);mask:linear-gradient(transparent 6%,#0003 30%,#000 56%);filter:brightness(.1) saturate(.6);transition:filter 1.6s ease-out}
#ny .l img{left:0}#ny .r img{right:0}
#ny.lit .door img{filter:brightness(.92) saturate(1.08)}
#ny .beam{position:absolute;left:50%;bottom:0;width:150vmax;height:120vh;transform:translateX(-50%);opacity:0;pointer-events:none;background:conic-gradient(from -42deg at 50% 74%,transparent 0,#ffd98a55 14deg,transparent 22deg,#ffe9b866 34deg,transparent 43deg,#ffd98a66 54deg,transparent 64deg,#ffe9b84d 74deg,transparent 84deg)}
#ny.lit .beam{animation:nyBeam 2.6s ease-out both}
@keyframes nyBeam{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
#ny .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 66%,#fffbe9,#ffd98a 35%,transparent 75%);opacity:0;pointer-events:none}
#ny.lit .flash{animation:nyFlash .9s ease-out both}
@keyframes nyFlash{0%{opacity:.95}100%{opacity:0}}

#ny .dish{position:absolute;left:50%;top:66%;width:min(430px,84vw);aspect-ratio:600/420;transform:translate(-50%,-62%);transition:opacity .9s .25s,transform 1.1s .1s;pointer-events:none}
#ny.lit .dish{opacity:0;transform:translate(-50%,-30%)}
#ny .dish svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#ny .rim{opacity:.55;animation:nyRim 1.5s ease-in-out infinite alternate}
@keyframes nyRim{to{opacity:1}}
#ny .lid{transform-origin:50% 80%}
#ny.shake .lid{animation:nyShake .13s linear infinite}
@keyframes nyShake{0%,100%{transform:translate(-3px,-2px) rotate(-1.4deg)}50%{transform:translate(3px,-9px) rotate(1.6deg)}}
#ny.lit .lid{animation:nyLid 1s cubic-bezier(.2,.7,.4,1) both}
@keyframes nyLid{to{transform:translate(38vw,-130vh) rotate(300deg)}}

#ny canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#ny .say{position:absolute;left:0;right:0;text-align:center;padding:0 24px;transition:opacity .5s,transform .9s cubic-bezier(.2,.8,.2,1)}
#ny .before{bottom:max(9%,60px);font-size:16px;color:#ffe3a3}
#ny.shake .before,#ny.lit .before{opacity:0}
#ny .after{top:calc(var(--ny) + var(--fs)*.46);opacity:0;transform:translateY(18px);pointer-events:none}
#ny h2{font:400 clamp(30px,5.4vw,60px)/1.1 "Libre Caslon Text",serif;margin:0;text-wrap:balance;text-shadow:0 2px 24px #12091a}
#ny p{font-size:clamp(15px,1.5vw,18px);line-height:1.5;max-width:34em;text-wrap:balance;margin:10px auto 0;color:#fbeccb;text-shadow:0 1px 14px #12091a,0 0 4px #12091a}
#ny .acts{position:absolute;left:0;right:0;bottom:calc(26px + env(safe-area-inset-bottom));display:flex;gap:12px;justify-content:center;flex-wrap:wrap;padding:0 20px;opacity:0;visibility:hidden;transition:opacity .7s}
#ny.done .after{opacity:1;transform:none}
#ny.done .acts{opacity:1;visibility:visible;transition-delay:.5s}
#ny .btn{position:relative;overflow:hidden;min-height:50px;padding:0 26px;display:inline-flex;align-items:center;justify-content:center;font:600 16px "Instrument Sans",sans-serif;border-radius:4px;cursor:pointer;text-decoration:none;border:1px solid #ffe3a3}
#ny .go{background:#ffe3a3;color:#211c17}
#ny .go i{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#e41e25;transform:scaleX(0);transform-origin:0 50%}
#ny.done:not(.hold) .go i{animation:nyBar 12s linear forwards}
@keyframes nyBar{to{transform:scaleX(1)}}
#ny .wa{background:#12091ad9;color:#fff6e2}
#ny .seal{position:absolute;left:14px;top:calc(12px + env(safe-area-inset-top));width:clamp(58px,7vw,92px);aspect-ratio:1;border-radius:50%;background:#fffdf7;display:grid;place-items:center;box-shadow:0 0 0 2px #e8b04b}
#ny .seal img{width:76%;height:auto}
#ny{outline:0}
#ny .skip{position:absolute;right:14px;top:calc(12px + env(safe-area-inset-top));min-height:44px;padding:0 14px;background:#12091a99;border:0;border-radius:4px;color:#fff6e2;font:500 15px "Instrument Sans",sans-serif;cursor:pointer}
#ny :focus-visible{outline:3px solid #fff;outline-offset:3px}
#ny.open .door{filter:brightness(1.3)}
#ny.open .l{transform:rotateY(-100deg)}
#ny.open .r{transform:rotateY(100deg)}
#ny.open>:not(.door){opacity:0!important;transition:opacity .35s}
@media(max-width:560px){#ny .acts{flex-direction:column;align-items:stretch}#ny .door img{height:66%;bottom:0;object-position:50% 100%;-webkit-mask:linear-gradient(transparent 4%,#0003 26%,#000 48%,#000 74%,#0000 97%);mask:linear-gradient(transparent 4%,#0003 26%,#000 48%,#000 74%,#0000 97%)}}
@media(max-height:520px){#ny p{display:none}}
@media(prefers-reduced-motion:reduce){#ny *,#ny .door{animation:none!important;transition:none!important}#ny .lid{display:none}}
`;
var HTML=`<div id="ny" role="dialog" aria-modal="true" tabindex="-1" aria-label="Happy New Year 2027 from Divine Home India">
  <div class="door l"><img alt="" src="/images/site/w/gate-bg-1600.webp" srcset="/images/site/w/gate-bg-960.webp 960w, /images/site/w/gate-bg-1600.webp 1600w" sizes="(max-width:700px) 200vw, 100vw"></div>
  <div class="door r"><img alt="" src="/images/site/w/gate-bg-1600.webp" srcset="/images/site/w/gate-bg-960.webp 960w, /images/site/w/gate-bg-1600.webp 1600w" sizes="(max-width:700px) 200vw, 100vw"></div>
  <div class="beam"></div>
  <div class="dish" aria-hidden="true">
    <svg viewBox="0 0 600 420">
      <defs>
        <linearGradient id="nyCu" x1="0" x2="1"><stop offset="0" stop-color="#5a2413"/><stop offset=".22" stop-color="#d98a5b"/><stop offset=".36" stop-color="#ffe0bd"/><stop offset=".52" stop-color="#b9623a"/><stop offset=".8" stop-color="#7a3219"/><stop offset="1" stop-color="#d08155"/></linearGradient>
        <radialGradient id="nyGl"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffc95e" stop-opacity=".8"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>
        <radialGradient id="nyDm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3b1206" stop-opacity=".38"/><stop offset=".7" stop-color="#3b1206" stop-opacity=".06"/><stop offset="1" stop-color="#fff0d8" stop-opacity=".3"/></radialGradient>
        <pattern id="nyHm" width="26" height="22" patternUnits="userSpaceOnUse"><ellipse cx="7" cy="6" rx="7" ry="6" fill="url(#nyDm)"/><ellipse cx="20" cy="17" rx="7" ry="6" fill="url(#nyDm)"/></pattern>
      </defs>
      <ellipse cx="300" cy="352" rx="286" ry="50" fill="url(#nyCu)"/>
      <ellipse cx="300" cy="343" rx="286" ry="48" fill="#8a3f22"/>
      <ellipse cx="300" cy="343" rx="280" ry="45" fill="url(#nyCu)"/>
      <ellipse cx="300" cy="345" rx="262" ry="38" fill="#f3e6cf"/>
      <ellipse cx="300" cy="345" rx="246" ry="33" fill="none" stroke="#b5532f" stroke-width="5" stroke-dasharray="3 9"/>
      <ellipse class="rim" cx="300" cy="334" rx="270" ry="46" fill="url(#nyGl)"/>
    </svg>
    <svg class="lid" viewBox="0 0 600 420">
      <path d="M88 334C88 190 182 108 300 108S512 190 512 334C512 366 88 366 88 334Z" fill="url(#nyCu)"/>
      <path d="M88 334C88 190 182 108 300 108S512 190 512 334C512 366 88 366 88 334Z" fill="url(#nyHm)"/>
      <path d="M150 300C156 214 200 160 252 140" fill="none" stroke="#fff3dd" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>
      <path d="M80 330C80 372 520 372 520 330L520 341C520 384 80 384 80 341Z" fill="url(#nyCu)" stroke="#ffdcb0" stroke-opacity=".5"/>
      <rect x="289" y="88" width="22" height="24" rx="5" fill="url(#nyCu)"/>
      <circle cx="300" cy="72" r="24" fill="url(#nyCu)"/><circle cx="292" cy="64" r="6" fill="#fff3dd" opacity=".85"/>
    </svg>
  </div>
  <div class="flash"></div>
  <canvas></canvas>
  <div class="say before">Tap to lift the lid on 2027</div>
  <div class="say after">
    <h2>Happy New Year</h2>
    <p>May 2027 fill your home with guests, laughter and good food. With love from all of us at Divine Home India.</p>
  </div>
  <div class="acts">
    <button class="btn go">Enter the store<i></i></button>
    <button class="btn wa" type="button">Wish us on WhatsApp</button>
  </div>
  <div class="seal"><img alt="Divine Home India" src="/logo-mark.webp"></div>
  <button class="skip">Skip</button>
</div>`;
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
// Light effect on the whole site after the opening: a few drifting gold flecks, a small soft firework now and then
var nyAmbient=(function(){
  var cv=document.createElement('canvas');cv.id='amb';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W,H,D,fl=[],sp=[],raf=0,last=0,next=0,side=0;
  var GOLD=['#c98a1e','#e0a93a','#b9742a'],COL=['#e41e25','#d99a26','#0e7c7b','#2b3a8c','#b0157a'];
  function size(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.75);cv.width=W*D;cv.height=H*D;}
  function fleck(top){return{x:Math.random()*W,y:top?-12:Math.random()*H-H,s:2+Math.random()*2.6,v:.35+Math.random()*.45,a:Math.random()*6.3,w:.012+Math.random()*.02,c:GOLD[Math.random()*3|0]};}
  function pop(){
    side=1-side;var m=W<700,x=W*(side?.86+Math.random()*.08:.06+Math.random()*.08),y=H*(.18+Math.random()*.3),n=m?22:32,v=m?1.5:2.2,k=Math.random()*5|0;
    for(var i=0;i<n;i++){var a=i/n*6.283,q=i%2?1:.55;sp.push({x:x,y:y,vx:Math.cos(a)*v*q,vy:Math.sin(a)*v*q,l:1,c:COL[(k+i%2)%5]});}
  }
  function frame(now){
    raf=requestAnimationFrame(frame);var dt=Math.min((now-last)/16.7,2.4)||1,i,p;last=now;
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    if(location.pathname.indexOf('/admin')===0)return; // staff panel stays clean
    for(i=0;i<fl.length;i++){
      p=fl[i];p.a+=p.w*dt;p.y+=p.v*dt;p.x+=Math.sin(p.a)*.3*dt;if(p.y>H+12)p=fl[i]=fleck(1);
      c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,.35+.65*Math.abs(Math.cos(p.a*1.7)));
      c.globalAlpha=.6;c.fillStyle=p.c;c.fillRect(-p.s,-p.s,p.s*2,p.s*2);c.restore();
    }
    if(now>next){pop();next=now+7000+Math.random()*4000;}
    c.lineCap='round';c.lineWidth=2;
    for(i=sp.length;i--;){
      p=sp[i];var f=Math.pow(.97,dt);p.vx*=f;p.vy=p.vy*f+.012*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=.011*dt;
      if(p.l<=0){sp.splice(i,1);continue;}
      c.globalAlpha=p.l*.65;c.strokeStyle=p.c;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*4,p.y-p.vy*4);c.stroke();
    }
    c.globalAlpha=1;
  }
  function start(){
    if(raf||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    size();fl=[];sp=[];for(var i=0,n=W<700?9:18;i<n;i++)fl.push(fleck(0));
    last=performance.now();next=last+2200;raf=requestAnimationFrame(frame);
  }
  addEventListener('resize',function(){if(raf)size();});
  return{start:start};
})();

function opening(){
  document.body.insertAdjacentHTML('beforeend',HTML);
  var root=document.getElementById('root'),html=document.documentElement;
  root.inert=true;html.style.overflow='hidden';
  var cover=document.getElementById('ny-cover');if(cover)cover.remove();
  var ny=document.getElementById('ny'),cv=ny.querySelector('canvas'),c=cv.getContext('2d');
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var COL=['#ff4a4f','#ffc857','#25c9c4','#6d83ff','#ff4fc0','#fff1c9'];
  var W,H,D,FS,NY,parts=[],rockets=[],sparks=[],phase='idle',t0=0,timers=[],raf=0,last=0,nextRocket=0,solid=0,ptr={x:-999,y:-999};

  function later(f,ms){timers.push(setTimeout(f,ms));}
  function size(){
    W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,1.75);
    cv.width=W*D;cv.height=H*D;
    FS=Math.min(W*.42,H*.37,360);NY=Math.max(FS*.5+(W<700?48:34),H*.215);
    ny.style.setProperty('--fs',FS+'px');ny.style.setProperty('--ny',NY+'px');
  }
  function font(k){return FS*k+'px "DM Serif Display",Georgia,serif';}
  function points(txt,n){
    var o=document.createElement('canvas');o.width=Math.ceil(W);o.height=Math.ceil(FS*1.3);
    var x=o.getContext('2d',{willReadFrequently:true});
    x.font=font(1);x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,o.height/2);
    var d=x.getImageData(0,0,o.width,o.height).data,p=[];
    for(var j=0;j<o.height;j+=2)for(var i=0;i<o.width;i+=2)if(d[(j*o.width+i)*4+3]>128)p.push([i,j-o.height/2+NY]);
    var out=[];for(var k=0;k<n;k++)out.push(p.length?p[Math.random()*p.length|0]:[W/2,NY]);
    return out;
  }
  function aim(txt){points(txt,parts.length).forEach(function(q,i){parts[i].tx=q[0];parts[i].ty=q[1];});}
  function make(){
    var n=W<700?1500:3000;parts=[];
    for(var i=0;i<n;i++)parts.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,tx:0,ty:0,s:.7+Math.random()*1.5,p:Math.random()*6.3,k:.6+Math.random()*.8,c:Math.random()<.82?(Math.random()<.5?'#ffd479':'#fff0c4'):COL[Math.random()*5|0]});
  }
  // Bursts come out in the shapes of the trays: round, square, oval, and a plain peony
  function burst(x,y,big){
    var col=COL[Math.random()*COL.length|0],col2=COL[Math.random()*COL.length|0],kind=Math.random()*4|0,n=(W<700?54:84)*(big?1.5:1),v=(W<700?4.2:6)*(big?1.35:1);
    for(var i=0;i<n;i++){
      var a=i/n*6.283,r=1,ux=Math.cos(a),uy=Math.sin(a);
      if(kind===0)r=i%3?1:.55;
      if(kind===1){r=.8/Math.pow(Math.pow(Math.abs(ux),6)+Math.pow(Math.abs(uy),6),1/6);if(i%3===0)r*=.6;}
      if(kind===2){uy*=.55;r=i%3?1.2:.7;}
      if(kind===3)r=.25+Math.random();
      sparks.push({x:x,y:y,vx:ux*r*v,vy:uy*r*v,l:1,d:.010+Math.random()*.007,c:i%3?col:col2});
    }
    if(sparks.length>1400)sparks.splice(0,sparks.length-1400);
  }
  function rocket(x,y){rockets.push({x:x+(Math.random()-.5)*90,y:H+10,tx:x,ty:y,n:0});}

  function frame(now){
    raf=requestAnimationFrame(frame);
    var dt=Math.min((now-last)/16.7,2.4)||1;last=now;
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    var i,p;
    if(phase==='show'){
      solid=Math.min(1,solid+.012*dt);
      if(now>nextRocket){rocket(W*(.08+Math.random()*.84),H*(.08+Math.random()*.36));nextRocket=now+260+Math.random()*480;}
    }
    c.globalCompositeOperation='lighter';c.lineCap='round';
    for(i=rockets.length;i--;){
      p=rockets[i];var ox=p.x,oy=p.y;p.n+=.026*dt;
      p.x+=(p.tx-p.x)*.07*dt;p.y+=(p.ty-p.y)*.07*dt;
      c.strokeStyle='#ffe3a3';c.lineWidth=2.2;c.globalAlpha=.9;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(ox-(p.x-ox)*2,oy-(p.y-oy)*2);c.stroke();
      if(p.n>=1||Math.abs(p.y-p.ty)<14){burst(p.x,p.y);rockets.splice(i,1);}
    }
    c.lineWidth=W<700?2.2:3;
    for(i=sparks.length;i--;){
      p=sparks[i];var f=Math.pow(.966,dt);p.vx*=f;p.vy=p.vy*f+.045*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=p.d*dt;
      if(p.l<=0){sparks.splice(i,1);continue;}
      c.globalAlpha=p.l<.35&&Math.random()<.4?.15:Math.min(1,p.l*1.3);
      c.strokeStyle=p.c;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*3.2,p.y-p.vy*3.2-.1);c.stroke();
    }
    // solid gold numerals fade in under the glitter so 2027 stays easy to read
    if(solid>0){
      c.globalCompositeOperation='source-over';c.globalAlpha=solid;
      var g=c.createLinearGradient(0,NY-FS*.4,0,NY+FS*.4),s=(now/2600)%1;
      g.addColorStop(0,'#fff3cf');g.addColorStop(.45,'#f0b84f');g.addColorStop(.55,'#b9742a');g.addColorStop(1,'#ffdf97');
      c.font=font(1);c.textAlign='center';c.textBaseline='middle';
      c.shadowColor='#ffb02e';c.shadowBlur=26*D;c.fillStyle=g;c.fillText('2027',W/2,NY);c.shadowBlur=0;
      var sx=W*(-.3+s*1.6),h=c.createLinearGradient(sx-90,0,sx+90,40);
      h.addColorStop(0,'rgba(255,255,255,0)');h.addColorStop(.5,'rgba(255,255,255,.85)');h.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=h;c.fillText('2027',W/2,NY);
      c.globalCompositeOperation='lighter';
    }
    var k=phase==='suck'?.016:phase==='show'?.012:.02,dmp=Math.pow(phase==='suck'?.9:.88,dt);
    for(i=0;i<parts.length;i++){
      p=parts[i];
      p.vx+=(p.tx-p.x)*k*p.k*dt;p.vy+=(p.ty-p.y)*k*p.k*dt;
      if(phase==='suck'){p.vx+=(p.ty-p.y)*.012*dt;}
      else{var dx=p.x-ptr.x,dy=p.y-ptr.y,q=dx*dx+dy*dy;if(q<8100){q=Math.sqrt(q)||1;p.vx+=dx/q*(90-q)*.05*dt;p.vy+=dy/q*(90-q)*.05*dt;}}
      p.vx*=dmp;p.vy*=dmp;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(phase==='suck'&&p.y>H*.5)continue;
      c.globalAlpha=.55+.45*Math.sin(now/260+p.p);c.fillStyle=p.c;
      var z=p.s*(phase==='wait'?1.05:1);c.fillRect(p.x-z,p.y-z,z*2,z*2);
    }
    c.globalAlpha=1;
  }

  function lift(){
    if(phase!=='wait')return;
    phase='suck';ny.classList.add('shake');
    parts.forEach(function(p){p.tx=W/2+(Math.random()-.5)*W*.1;p.ty=H*.64;});
    later(function(){
      phase='show';ny.classList.remove('shake');ny.classList.add('lit');aim('2027');
      parts.forEach(function(p){var a=-1.57+(Math.random()-.5)*1.9,v=14+Math.random()*34;p.x=W/2;p.y=H*.64;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;});
      burst(W*.5,H*.3,1);later(function(){burst(W*.2,H*.24,1);burst(W*.8,H*.24,1);},260);
      nextRocket=performance.now()+700;
    },1150);
    later(function(){ny.classList.add('done');ny.focus({preventScroll:true});auto();},2700);
  }
  var autoT;function auto(){clearTimeout(autoT);autoT=setTimeout(enter,12000);}
  function enter(){
    if(phase==='idle')return;phase='idle';clearTimeout(autoT);timers.forEach(clearTimeout);timers=[];
    root.inert=false;html.style.overflow='';
    ny.classList.add('open');nyAmbient.start();
    setTimeout(function(){ny.remove();cancelAnimationFrame(raf);},calm?0:1350);
  }
  function start(){
    cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];clearTimeout(autoT);
    ny.className='';rockets=[];sparks=[];solid=0;size();
    if(calm){phase='show';parts=[];solid=1;ny.classList.add('lit','done');
      c.setTransform(D,0,0,D,0,0);c.font=font(1);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f0b84f';c.fillText('2027',W/2,NY);return;}
    make();aim('2026');phase='wait';last=performance.now();raf=requestAnimationFrame(frame);
    later(lift,4200);
  }

  ny.addEventListener('pointermove',function(e){ptr.x=e.clientX;ptr.y=e.clientY;});
  ny.addEventListener('pointerleave',function(){ptr.x=ptr.y=-999;});
  ny.addEventListener('pointerdown',function(e){
    if(e.target.closest('button,a'))return;
    if(phase==='wait')lift();
    else if(phase==='show'&&!calm){burst(e.clientX,e.clientY,1);if(ny.classList.contains('done')){ny.classList.add('hold');clearTimeout(autoT);}}
  });
  ny.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')ptr.x=ptr.y=-999;});
  ny.querySelector('.go').onclick=enter;ny.querySelector('.skip').onclick=enter;
  ny.querySelector('.wa').onclick=function(){ny.classList.add('hold');clearTimeout(autoT);
    // a button, not a link: analytics.js counts wa.me links as Meta Contact leads and a greeting is not a lead
    window.open('https://wa.me/918459495594?text='+encodeURIComponent('Happy New Year 2027, Divine Home India!'),'_blank','noopener');};
  addEventListener('keydown',function(e){if(e.key==='Escape'&&ny.isConnected)enter();});
  addEventListener('resize',function(){if(!ny.isConnected)return;size();if(!calm)aim(phase==='show'?'2027':'2026');});

  var go=false;function boot(){if(!go){go=true;start();}}
  document.fonts.load('80px "DM Serif Display"','2067').then(boot,boot);setTimeout(boot,1500);
}

if(window.__dhiNY){
  var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=DM+Serif+Display&text=0267&display=swap';
  f.onload=f.onerror=function(){
    if(opening.done)return;
    if(!document.getElementById('root')){setTimeout(f.onload,50);return;}
    opening.done=1;opening();
  };
  setTimeout(f.onload,1200);document.head.appendChild(f);
}else setTimeout(nyAmbient.start,location.pathname==='/'?4000:1200);
})();
