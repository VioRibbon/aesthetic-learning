function showGarden(stage, reducedMotion) {
  const $ = id => stage.querySelector("#" + id);
  stage.innerHTML = `
    <h2>叶子怎么蔫了？<span class="en" lang="en">Why are the leaves drooping?</span></h2>
    <p>放学回家，两盆向日葵都蔫了。只给右盆浇水，盯住叶尖看。
      <span class="en" lang="en">Both sunflowers are drooping. Water just the one on the right and watch the leaf tips.</span></p>
    <div class="theatre" aria-label="立体纸景，左盆不浇水，右盆浇水">
      <div class="paperbook">
        <div class="sheet"></div><div class="sheet"></div><div class="turning"></div>
        <div class="cut peaks"></div><div class="cut village"></div><div class="cut woods"></div>
        <div id="control" class="cut flower"><canvas width="448" height="512"></canvas></div>
        <div id="test" class="cut flower">
          <canvas width="448" height="512"></canvas>
          <svg class="pour" viewBox="0 0 448 512" hidden>
            <defs>
              <linearGradient id="brass" x2="0" y2="1">
                <stop stop-color="#935323"/><stop offset=".35" stop-color="#ffd993"/><stop offset="1" stop-color="#914921"/>
              </linearGradient>
            </defs>
            <path d="M339 366Q285 365 261 378" fill="none" stroke="#3d9dc9" stroke-width="7" stroke-linecap="round"/>
            <path d="M339 365Q285 364 261 377" fill="none" stroke="#cef4ff" stroke-width="3"/>
            <g transform="translate(91 118) scale(.8)" fill="url(#brass)" stroke="#955938" stroke-width="2">
              <path d="M310 303Q370 294 408 223L437 246Q388 302 312 317Z"/>
              <path d="M298 295L318 299L323 322L302 326Z"/>
            </g>
            <g fill="#459dcc"><ellipse cx="256" cy="378" rx="14" ry="3"/><circle cx="245" cy="369" r="3"/><circle cx="273" cy="373" r="3"/></g>
            <g transform="translate(91 118) scale(.8) translate(388 194) rotate(-33 42 47)">
              <path d="M84 12C145 -7 149 73 91 80M14 0Q43 -77 78 0" stroke="#155049" stroke-width="11" fill="none"/>
              <path d="M5 2H91L101 92Q54 107 -4 92Z" fill="#24746a" stroke="#184e48" stroke-width="3"/>
              <path d="M18 7H41L40 93H10Z" fill="#63aca2"/>
              <ellipse cx="48" cy="2" rx="44" ry="8" fill="#143c38" stroke="#e8b865" stroke-width="4"/>
              <path d="M-1 81Q46 92 99 81" fill="none" stroke="#f7ce78" stroke-width="4"/>
            </g>
          </svg>
        </div>
      </div>
    </div>
    <div class="actions"><button class="primary" id="water">给右盆浇水<span class="en" lang="en">Water the right plant</span></button>
      <a class="primary" id="zoom" href="#wilt" hidden>放大叶子<span class="en" lang="en">Look inside</span> →</a>
      <button id="again" hidden>再试一次<span class="en" lang="en">Replay</span></button>
    </div>
    <p id="result" role="status"></p>`;

  // 一张 8 × 8 的透明序列图，左右两盆共用同一机位的第 1 帧。
  const frames = new Image();
  const left = $("control canvas").getContext("2d");
  const right = $("test canvas").getContext("2d");
  function draw(ctx, frame) {
    ctx.clearRect(0, 0, 448, 512);
    ctx.drawImage(frames, frame % 8 * 448, Math.floor(frame / 8) * 512, 448, 512, 0, 0, 448, 512);
  }
  $("water").disabled = true;
  frames.onload = () => {
    draw(left, 0);
    draw(right, 0);
    $("water").disabled = false;
  };
  frames.src = "art/lift.webp";
  $("water").onclick = $("again").onclick = () => {
    stage.classList.remove("recorded");
    $("zoom").hidden = $("again").hidden = true;
    $("water").hidden = false;
    $("water").disabled = true;
    $("water").innerHTML = '正在吸水<span class="en" lang="en">Taking up water</span>';
    $("result").innerHTML = '动画加快了吸水的过程。<span class="en" lang="en">Real plants need more time.</span>';
    const pour = stage.querySelector(".pour");
    const start = performance.now();
    let last = -1;
    function tick(now) {
      if (!stage.isConnected) return;
      const ms = reducedMotion.matches ? 3400 : now - start;
      const frame = Math.min(63, Math.max(0, Math.floor((ms - 650) / 42)));
      pour.toggleAttribute("hidden", ms >= 850);
      if (frame !== last) {
        draw(right, frame);
        last = frame;
      }
      if (frame < 63) return requestAnimationFrame(tick);
      stage.classList.add("recorded");
      $("result").innerHTML = '只有右边的叶子挺起来了！<span class="en" lang="en">Only the watered plant perked up!</span>';
      $("water").hidden = true;
      $("zoom").hidden = $("again").hidden = false;
    }
    tick(start);
  };
}
