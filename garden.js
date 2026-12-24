function showGarden(stage, reducedMotion) {
  const $ = id => stage.querySelector("#" + id);
  stage.innerHTML = `
    <div class="copy">
      <div class="kicker">生物 · 植物和水</div>
      <h2><a class="card" data-id="wilt" href="#wilt">叶子怎么蔫了？</a></h2>
      <p class="intro">早上，窗台上的向日葵还挺着。放学回来，叶子全耷拉下来了。摸摸盆里的土，干干的。浇点水，叶子还能挺起来吗？</p>
      <button class="primary" id="water"><svg aria-hidden="true" viewBox="0 0 24 24" fill="#a0e4ff"><path d="M12 1C10 7 4 10 4 15a8 8 0 0 0 16 0C20 10 14 7 12 1"/><path d="M8 14q-1 5 4 5" stroke="#fff" fill="none" stroke-width="2" stroke-linecap="round"/></svg>给它浇点水</button>
    </div>
    <div class="picture"><div class="scene" id="garden"></div><div class="plant" id="storyPlant"></div></div>`;

  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const svg=(view,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" aria-hidden="true">'+body+'</svg>';

  $("garden").innerHTML=svg("0 0 620 510",`
  <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8cd9d5"/><stop offset=".68" stop-color="#ffffc6"/></linearGradient>
  <linearGradient id="fur" x2=".25" y2="1"><stop stop-color="#ffb347"/><stop offset="1" stop-color="#de6025"/></linearGradient>
  <linearGradient id="wood" x2=".2" y2="1"><stop stop-color="#ffe3a1"/><stop offset="1" stop-color="#edb972"/></linearGradient>
  <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".79" numOctaves="3" stitchTiles="stitch"/></filter>
  </defs>
  <rect width="620" height="510" fill="url(#sky)"/>
  <circle cx="530" cy="86" r="87" fill="#fff5a7" opacity=".4"/><circle cx="530" cy="86" r="63" fill="#fff4ad"/>
  <path fill="#fffde4" d="M0 143h244q-5-22-43-22c-13-41-63-39-79-15C100 63 39 63 32 116Q11 113 0 123ZM426 154h232v-44q-25-7-48 9c-29-31-69-20-78 9Q493 106 479 138Q443 134 426 154"/>
  <path fill="#9cc6ac" d="M0 274Q155 89 302 256Q480 184 620 212V401H0"/>
  <path fill="#699f7b" d="M0 285Q84 221 182 248T406 285T620 223V410H0"/>
  ${seq(10,i=>`<g transform="translate(${25+i*68} ${295+29*Math.sin(i)})"><path fill="#fff0c7" d="M0 0h44v54H0Z"/><path fill="#c86743" d="M-6 0l28-24L51 0Z"/><path fill="#56817a" d="M12 13h7v13h-7zm14 0h7v13h-7z"/></g>`)}
  <path fill="#477f5c" d="M0 341Q37 267 82 301T171 325Q259 228 354 328T506 324Q525 258 596 296Q610 268 625 272V430H0"/>
  ${seq(27,i=>`<ellipse cx="${i*25}" cy="${372+18*Math.sin(i*3)}" rx="34" ry="${49+10*Math.sin(i)}" fill="${['#98b956','#83ab57','#b7c966'][i%3]}"/>`)}
  <path fill="#446f42" d="M620 162Q554 259 556 419h70"/>
  <rect y="410" width="620" height="100" fill="url(#wood)"/>
  <path d="M0 423H620M0 456H620M0 484H620" stroke="#b9793f" stroke-width="2" opacity=".45"/>
  <path d="M304 425l-23 29M559 456l15 29" stroke="#b9793f" stroke-width="2"/>
  <g transform="translate(121 350) rotate(-8)">
  <path d="M-66 50Q-89 34-74-1L-64-67Q-61-80-48-67L-21-39Q6-47 30-35L63-60Q73-66 74-53L72-6Q88 34 61 63L65 75L-68 56Z" fill="url(#fur)"/>
  <path d="M-62-27l5-30 23 22ZM45-30l22-19-2 34" fill="#c15b42"/>
  <path d="M-11-41l9 24 6-25M13-41l7 19 6-15M-77 12l23 10-23 3M-74 33l28 4-24 8M75 21l-13 4 11 4" fill="#b45224"/>
  <path d="M-46 56Q-45 32-20 37Q0 34 14 21Q23 14 32 28C55 32 67 49 47 71" fill="#fff2cb"/>
  ${[-10,46].map(x=>`<ellipse cx="${x}" cy="8" rx="12" ry="15" fill="#fff8e6"/><ellipse cx="${x+4}" cy="5" rx="8" ry="12" fill="#202f29"/><circle cx="${x+6}" cy="0" r="3" fill="#fff"/>`).join("")}
  <path fill="#8f3923" d="M13 23Q22 18 29 23L21 31Z"/><path d="M21 30q-2 11-11 5m11-5q3 10 11 5M-15 34L-71 23m57 19-50 9M52 33l48-9M53 39l46 5" stroke="#6b4325" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </g>
  <path d="M40 410H238V445H35Z" fill="url(#wood)"/>
  <g fill="#fff1cf" stroke="#d0833c" stroke-width="2"><path d="M57 424Q50 382 93 398Q110 425 88 427H65Z"/><path d="M158 423Q150 383 193 398Q208 426 186 428H166Z"/></g>
  <path d="M70 427v-8m12 8v-8m90 8v-8m13 8v-8" stroke="#c88a5e" stroke-width="2"/>
  <rect filter="url(#paper)" width="620" height="510" opacity=".10" style="mix-blend-mode:multiply"/>
  `);
  $("garden").firstChild.setAttribute("preserveAspectRatio","xMinYMax slice");

  function makePlant(id) {
   const paint = n=>"url(#"+id+n+")";
   $(id).innerHTML=svg("0 0 440 447",`
   <defs>
   <linearGradient id="${id}pot"><stop stop-color="#ae3c24"/><stop offset=".22" stop-color="#d8592e"/><stop offset=".78" stop-color="#fb9653"/><stop offset="1" stop-color="#ffbc6d"/></linearGradient>
   <linearGradient id="${id}petal" x2="0" y2="1"><stop stop-color="#fff193"/><stop offset=".3" stop-color="#ffce27"/><stop offset=".86" stop-color="#ee8314"/></linearGradient>
   <linearGradient id="${id}leaf" x1="0" y1=".6" x2="1" y2=".3"><stop stop-color="#124e37"/><stop offset=".56" stop-color="#378240"/><stop offset="1" stop-color="#96bf34"/></linearGradient>
   </defs>
   <ellipse cx="215" cy="418" rx="124" ry="16" fill="#813a20" opacity=".18"/>
   <path d="M145 324l18 80q4 25 77 24t76-24l17-80" fill="${paint('pot')}"/>
   <path d="M152 347Q239 370 327 347" stroke="#9c321f" stroke-width="15" opacity=".32" fill="none"/>
   <path d="M159 381q78 22 162 0" stroke="#ffe8af" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round" opacity=".85" fill="none"/>
   <path d="M137 310v28C154 365 331 364 342 338v-28Z" fill="${paint('pot')}"/>
   <ellipse cx="239" cy="310" rx="103" ry="20" fill="#ffb077"/>
   <ellipse class="soil" cx="239" cy="311" rx="92" ry="13" fill="#865132"/>
   ${seq(21,i=>`<ellipse cx="${156+i*8}" cy="${313+5*Math.sin(i*37)}" rx="${i%3+1.6}" ry="2" fill="#542f18" opacity=".5"/>`)}
   <g class="stem" stroke-linecap="round" fill="none"><path stroke="#245636" stroke-width="14"/><path stroke="#80ac40" stroke-width="5"/></g>
   <g class="leaves">${seq(5,i=>`<g opacity="${i === 1 ? .9 : 1}"><path class="blade" fill="${paint('leaf')}" stroke="#205b34" stroke-width="1.7"/><path class="light" fill="#c9e955" opacity=".34"/><path class="veins" fill="none" stroke="#cde989" stroke-width="1.6" opacity=".75"/></g>`)}</g>
   <g class="bloom">
   ${seq(22,i=>`<path transform="rotate(${i*360/22}) scale(1 ${1+.05*Math.sin(i*88)})" fill="#e68516" d="M-10-23Q-21-58 0-74Q21-58 10-23"/>`)}
   ${seq(18,i=>`<path transform="rotate(${i*20+5})" fill="${paint('petal')}" stroke="#e59014" stroke-width=".7" d="M-9-22Q-20-57 0-76Q18-57 9-22"/>`)}
   <circle r="39" fill="#dc7112"/><circle r="34" fill="#70321c"/>
   ${seq(117,i=>`<circle cx="${Math.cos(i*2.4)*Math.sqrt(i)*3.1}" cy="${Math.sin(i*2.4)*Math.sqrt(i)*3.1}" r="2.1" fill="${i%3?'#a7541c':'#dd8827'}"/>`)}
   </g>
   <g class="rain" fill="#4aadeb" stroke="#e0f8ff" stroke-width="1.3">${seq(12,i=>'<path d="M0-9Q-11 7 0 7Q11 7 0-9"/>')}</g>
   `);
   const group=q=>$(id).querySelector(q);
   const stem=group(".stem"),bloom=group(".bloom"),leaves=group(".leaves"),rain=group(".rain");
   return (t,time=0) => {
     const droop=1-t, dx=65*droop, top=86+droop*45;
     const edge=x=>"M"+(240+x)+" 310 Q"+(235+x)+" 182 "+(236+x+dx)+" "+top;
     stem.children[0].setAttribute("d",edge(0));stem.children[1].setAttribute("d",edge(3));
     bloom.setAttribute("transform",`translate(${236+dx} ${top}) rotate(${droop*42-8}) scale(1 ${1-droop*.35})`);
     [...leaves.children].forEach((leaf,i)=>{
       const side=i%2?1:-1;
       const f=.71-.112*i;
       const x=240-10*f+(6+dx)*f*f, y=310-256*f+(top-54)*f*f;
       const size=[.8,.82,1.03,1,.77][i];
       leaf.setAttribute("transform",`translate(${x} ${y}) scale(${side*size} ${size}) rotate(${-32+i*6+droop*9})`);
       const length=166-droop*38, height=6+droop*(111-i*10);
       const upper=`M0 0Q25-7 37-5C66-52 ${length-9} ${height-87} ${length} ${height}`;
       leaf.children[0].setAttribute("d",upper+`C${length-31} ${height+5} 86 54 37 2Q21 0 0 4Z`);
       leaf.children[1].setAttribute("d",upper+"Q91-37 37 0Z");
       let veins=`M0 0L37 0Q91-37 ${length} ${height}`;
       for(let j=0;j<4;j++){
         const u=.08+j*.143,v=1-u;
         const px=37*v*v+182*v*u+length*u*u,py=-74*u*v+height*u*u;
         const a=Math.atan2((height+37)*u-37*v,(length-91)*u+54*v);
         for(const d of [-1,1])veins+=`M${px} ${py}l${(14-6*u)*Math.cos(a+d*.85)} ${(14-6*u)*Math.sin(a+d*.85)}`;
       }
       leaf.children[2].setAttribute("d",veins);
     });
     group(".soil").setAttribute("fill",time>.25||t>0?"#58301f":"#936243");
     [...rain.children].forEach((drop,i)=>{
       const u=(time-i*.075)*1.35;
       drop.style.opacity=u>0&&u<1?1:0;
       drop.setAttribute('transform',`translate(${380-(69+i%3*14)*u} ${135+170*u*u}) rotate(22)`);
     });
   };
  }

  makePlant("storyPlant")(0);
  $("water").onclick = () => {
    stage.classList.add("lab");
    stage.innerHTML = `
      <h2><a class="card" data-id="wilt" href="#wilt">水能把叶子撑起来吗？</a></h2>
      <p class="intro">这两盆花都缺水了。只给右盆浇水，看哪边的叶尖先抬起来。</p>
      <div class="trial">
        <div class="sample"><h3>左盆 · 不浇水</h3><div class="drawing" id="control"></div></div>
        <div class="sample"><h3>右盆 · 浇水</h3><div class="drawing" id="test"></div></div>
      </div>
      <p id="result" role="status"></p>
      <div class="actions"><a class="primary" href="#wilt">放大叶子找答案 →</a>
        <button id="again">再看一次</button></div>`;
    makePlant("control")(0);
    const water = makePlant("test");
    let frame;
    function play() {
      cancelAnimationFrame(frame);
      stage.scrollIntoView({block:"nearest"});
      $("result").textContent = "动画加快了吸水的过程，真实的花需要更多时间。";
      const start = performance.now();
      function tick(now) {
        if (!stage.isConnected) return;
        const s = reducedMotion.matches ? 4 : (now - start) / 1000;
        const t = Math.min(1, Math.max(0, (s - .8) / 2.3));
        water(t * t * (3 - 2*t), s);
        if (t < 1) frame = requestAnimationFrame(tick);
        else $("result").textContent = "右边的叶子挺起来了！水从根进去，怎么撑起了叶子？";
      }
      tick(start);
    }
    $("again").onclick = play;
    stage.querySelector(".primary").focus({preventScroll:true});
    play();
  };
}
