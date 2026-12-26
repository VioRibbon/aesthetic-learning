// 知美学习 · 极简应用逻辑:卡片网格 / 详情 / 间隔复习队列(localStorage)
(function () {
  "use strict";
  var KEY = "aesthetic-learning-v1";
  var DAY = 86400000;
  var INTERVALS = [1, 3, 7, 30]; // 间隔重复:天
  var state = load();
  var subject = "全部", status = "all";
  const science = ["生物", "地理", "物理", "化学", "数学"];
  const topics = science.flatMap(name => CARDS.filter(card => card.subject === name));
  const walks = new Map([
    ["pond", {name:"池塘", crop:[10,2,9,90,90,81]}],
    ["mountain", {name:"山间", crop:[10,10,10,90,90,90]}],
    ["coast", {name:"海边", crop:[10,10,2,90,82,90]}]
  ]);
  const byId = new Map(CARDS.map(card => [card.id, card]));
  const first = ["wilt", "phyllotaxis", "earth", "dispersion", "moon"];
  const catalog = first.map(id => byId.get(id)).concat(
    topics.filter(card => !first.includes(card.id)), CARDS.filter(card => !science.includes(card.subject)));
  const volumes = [
    ["生物","Biology","#195942"],
    ["地理","Geography","#175b70"],
    ["物理","Physics","#183869"],
    ["化学","Chemistry","#63345e"],
    ["数学","Mathematics","#833c20"],
    ["文学","Literature","#424473"],
    ["历史","History","#8e3122"],
    ["艺术","Art","#9e4337"],
    ["计算机","Computing","#15545d"],
    ["心理学","Psychology","#62375a"]
  ];
  const chapters = new Map(volumes.map(([name]) => {
    const cards = catalog.filter(c => c.subject === name);
    const topics = new Set(cards.map(c => c.topic));
    return [name, [...topics].flatMap(topic => cards.filter(c => c.topic === topic))];
  }));
  const bookLink = card => card.id === "wilt" ? "garden" : card.id;
  function translation(text) {
    return '<span class="en" lang="en">' + esc(text) + '</span>';
  }
  $("#books").innerHTML = volumes.map(([name, english, color], i) =>
    `<a class="volume" href="#${bookLink(chapters.get(name)[0])}" style="--cloth:${color};--x:${i % 5 * 25}%;--y:${Math.floor(i / 5) * 100}%">
      <span class="jacket"><small>知美 · ${String(i+1).padStart(2,"0")}</small>
        <b>${name}</b><em lang="en">${english}</em></span></a>`).join("");
  const language = $("#language");
  function setLanguage(dual) {
    document.body.classList.toggle("dual", dual);
    language.ariaPressed = dual;
    language.textContent = dual ? "中英对照" : "中文";
  }
  language.onclick = () => {
    setLanguage(!document.body.classList.contains("dual"));
    localStorage.setItem("zhimei-bilingual", language.ariaPressed);
  };
  setLanguage(localStorage.getItem("zhimei-bilingual") !== "false");
  const homeTitle = document.title;
  let listY = 0;
  let closeModel, entrance;
  function whenVisible(element, play) {
    entrance?.disconnect();
    entrance = new IntersectionObserver(([entry], observer) => {
      if (entry.intersectionRatio < .5) return;
      observer.disconnect();
      play();
    }, { threshold: .5 });
    entrance.observe(element);
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // 状态: new 未学 / due 待复习(到期或标记还需复习) / known 已掌握未到期
  function statusOf(card) {
    var r = state[card.id];
    if (!r) return "new";
    if (r.due <= Date.now()) return "due";
    return r.mark === "known" ? "known" : "due";
  }
  function badge(card) {
    var s = statusOf(card);
    if (s === "due") return '<span class="badge due">待复习</span>';
    if (s === "known") return '<span class="badge known">已掌握</span>';
    return "";
  }

  function inSubject(card) {
    return subject === "全部" || (subject === "科学" ? science.includes(card.subject) : card.subject === subject);
  }

  function renderFilters() {
    var subjects = ["全部", "科学"];
    catalog.forEach(function (c) {
      if (subjects.indexOf(c.subject) < 0) subjects.push(c.subject);
    });
    $("#subject-filter").innerHTML = subjects.map(function (s) {
      return '<button data-subject="' + esc(s) + '"' +
        ` aria-pressed="${s === subject}"` + ">" + esc(s) + "</button>";
    }).join("");
    const menu = $("#topic");
    const names = new Set(catalog.filter(inSubject).map(c => c.topic));
    menu.hidden = names.size < 2;
    menu.replaceChildren(new Option("全部专题", ""));
    if (subject === "全部" || subject === "科学") {
      for (const [id, {name}] of walks) menu.add(new Option(name + "六问", id));
    }
    for (const name of names) menu.add(new Option(name));
  }

  function playDiagram(art, sheet) {
    const svg = art.querySelector("svg");
    const ctx = art.querySelector("canvas")?.getContext("2d");
    art.insertAdjacentHTML("beforeend", '<div class="playback"><button>▶ 播放' + translation("Play") + '</button>' +
      '<input type="range" aria-label="动画进度 Animation" min="0" max="1000" value="0"></div>');
    let tracks = svg?.getAnimations({subtree:true}) || [];
    const duration = sheet ? 3200 : Math.max(...tracks.map(a => a.effect.getComputedTiming().endTime));
    const button = art.querySelector("button"), slider = art.querySelector("input");
    let frame, time = 0, painted;
    function seek(ms) {
      time = ms;
      if (sheet) {
        const i = Math.round(ms / duration * 47);
        if (i !== painted) {
          ctx.clearRect(0, 0, 640, 400);
          ctx.drawImage(sheet, i % 6 * 640, Math.floor(i / 6) * 400, 640, 400, 0, 0, 640, 400);
          painted = i;
        }
      }
      for (const a of tracks) a.currentTime = ms;
      slider.value = Math.round(ms / duration * 1000);
      slider.style.setProperty("--progress", slider.value / 10 + "%");
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      button.innerHTML = time === duration ? "↻ 重播" + translation("Replay")
        : (time ? "▶ 继续" : "▶ 播放") + translation("Play");
    }
    function play(ms) {
      cancelAnimationFrame(frame);
      button.innerHTML = "Ⅱ 暂停" + translation("Pause");
      const start = performance.now() - ms;
      function tick(now) {
        if (!art.isConnected) return;
        seek(Math.max(0, Math.min(duration, now - start)));
        if (time < duration) frame = requestAnimationFrame(tick);
        else pause();
      }
      frame = requestAnimationFrame(tick);
    }
    button.onclick = () => frame ? pause() : play(time === duration ? 0 : time);
    slider.oninput = () => {
      seek(duration * slider.valueAsNumber / 1000);
      pause();
    };
    const replay = () => { if (!button.disabled) play(0); };
    let unfolded = false;
    if (sheet) {
      slider.disabled = button.disabled = true;
      sheet.onload = () => {
        slider.disabled = button.disabled = false;
        seek(reducedMotion.matches ? duration : 0);
        if (reducedMotion.matches) pause();
        else if (unfolded) replay();
      };
      if (reducedMotion.matches) return;
    }
    art.onanimationend = e => {
      if (e.animationName !== "unfold") return;
      unfolded = true;
      if (svg) tracks = svg.getAnimations({subtree:true});
      if (!time && !frame) replay();
      else seek(time);
    };
    return replay;
  }

  const forms = {
    diagram(art, card) {
      if (card.model) {
        art.innerHTML = '<canvas width="640" height="400" role="img" aria-label="' + esc(card.title) + '"></canvas>';
        const sheet = new Image();
        sheet.src = "art/" + card.id + ".webp";
        return playDiagram(art, sheet);
      }
      art.innerHTML = card.svg;
      if (!reducedMotion.matches) return playDiagram(art);
    },
    "interactive-2d": drawExperiment,
    "scene-3d"(art, card) {
      art.innerHTML = card.svg;
      import("three").then(THREE => {
        if (art.isConnected) showModel(THREE, art, card);
      }).catch(() => {});
    }
  };

  const rad = Math.PI / 180, ink = "#2b2620", red = "#b03a2e", blue = "#3a6ea5";
  const experiments = {
    shadows: { label: "太阳高度角", unit: "°", min: 30, max: 75, step: 1, value: 60, reference: 45, draw: shadow },
    thunder: { label: "闪电距离", unit: " 米", min: 340, max: 3060, step: 340, value: 2040, reference: 1020, draw: thunder },
    moon: { label: "从新月起转过", unit: "°", min: 0, max: 360, step: 15, value: 60, draw: moon },
    "cell-size": { label: "棱长", unit: "", min: 1, max: 4, step: 1, value: 2, reference: 1, draw: cellSize },
    pendulum: { label: "摆长", unit: " 米", min: .25, max: 1.25, step: .05, value: 1, reference: .25, draw: pendulum },
    dispersion: { label: "入射角", unit: "°", min: 49, max: 72, step: 1, value: 65, reference: 52, draw: dispersion },
    phyllotaxis: { label: "发散角", unit: "°", min: 90, max: 180, step: .5, value: 137.5, reference: 120, draw: phyllotaxis }
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function animate(art, update) {
    const button = document.createElement("button");
    art.querySelector("figcaption").prepend(button);
    let playing = !reducedMotion.matches;
    let frame, last;
    function tick(now) {
      if (!art.isConnected) return;
      update((now - last) / 1000);
      last = now;
      frame = requestAnimationFrame(tick);
    }
    function play(active) {
      playing = active;
      button.textContent = playing ? "Ⅱ" : "▶";
      button.ariaLabel = playing ? "暂停" : "播放";
      last = performance.now();
      if (playing) frame = requestAnimationFrame(tick);
      else cancelAnimationFrame(frame);
    }
    button.onclick = () => play(!playing);
    play(playing);
    return () => play(false);
  }

  function drawExperiment(art, card) {
    const {label, unit, min, max, step, value, reference, draw} = experiments[card.id];
    art.classList.add(card.id, "compare");
    let time = 0, flowers = false;
    function sample(initial, fixed) {
      const cell = document.createElement("div");
      cell.innerHTML = '<span></span><canvas height="600"></canvas>';
      art.append(cell);
      const canvas = cell.querySelector("canvas");
      const width = draw === pendulum ? 160 : draw === dispersion ? 320 : 208;
      canvas.width = width * 3;
      const ctx = canvas.getContext("2d");
      ctx.scale(3, 3);
      ctx.font = '14px "Microsoft YaHei", sans-serif';
      ctx.lineCap = "round";
      if ([pendulum, thunder, shadow].includes(draw)) cell.insertAdjacentHTML("beforeend", "<b></b>");
      function set(n) {
        cell.firstChild.textContent = draw === moon ? (fixed ? "俯看月球轨道" : "从地球看月相") :
          (fixed ? "固定 " : "") + (draw === cellSize ? "棱长 " : "") + n + unit;
        if (draw === pendulum) cell.lastChild.textContent = "周期 " + period(n).toFixed(3) + " 秒";
        if (draw === shadow) cell.lastChild.textContent = "影长 " + (1 / Math.tan(n * rad)).toFixed(2) + " 米";
        if (draw === thunder) cell.lastChild.textContent = "约 " + n / 340 + " 秒";
      }
      set(initial);
      return {set, paint(n, progress) {
        ctx.clearRect(0, 0, width, 200);
        ctx.fillStyle = ink;
        draw(ctx, n, {time, fixed, width, progress, flowers});
      }};
    }
    const left = sample(reference, true);
    const right = sample(value, false);
    let current = value;
    function paint(progress = 1) {
      left.paint(reference ?? current, progress);
      right.paint(current, progress);
    }
    art.insertAdjacentHTML("beforeend", `<figcaption>
      <label for="parameter">${label} <output></output></label>
      <input id="parameter" type="range" min="${min}" max="${max}" step="${step}" value="${value}">
    </figcaption>`);
    const input = art.querySelector("input");
    const readout = $(".readout");
    let frame;
    if (draw === phyllotaxis) {
      art.querySelector("figcaption").insertAdjacentHTML("afterbegin",
        '<select aria-label="观察对象"><option>叶片</option><option>向日葵花盘</option></select>');
      art.querySelector("select").onchange = function () {
        flowers = this.selectedIndex === 1;
        const note = field => esc(card[field]) + translation(EN[card.id][field]);
        $(".lead .print").innerHTML = flowers
          ? '<img src="art/sunflower.webp" alt="向日葵花盘上的小花排成相互交错的螺旋">'
          : illustration(card);
        $(".lead h2").innerHTML = note(flowers ? "flowerTitle" : "title");
        document.title = (flowers ? card.flowerTitle : card.title) + " · 知美学习";
        $(".lead .essence").innerHTML = note(flowers ? "flowerPrompt" : "prompt");
        $(".block h3").innerHTML = note(flowers ? "flowerHeading" : "heading");
        $(".block p").innerHTML = note(flowers ? "flowerEssence" : "essence");
        $(".deeper p").innerHTML = note(flowers ? "flowerExplain" : "explain");
        input.oninput();
        if (!reducedMotion.matches) trace();
      };
    }
    input.oninput = () => {
      entrance?.disconnect();
      cancelAnimationFrame(frame);
      current = input.valueAsNumber;
      right.set(current);
      art.querySelector("output").textContent = current + unit;
      input.style.setProperty("--progress", (current - min) / (max - min) * 100 + "%");
      if (draw === cellSize) readout.innerHTML = `<i>表面积 ÷ 体积</i><strong>${6 / current}</strong>`;
      if (draw === moon) {
        const names = ["新月", "蛾眉月", "上弦月", "盈凸月", "满月", "亏凸月", "下弦月", "残月"];
        const phase = 2 * Math.floor(current / 90) + (current % 90 ? 1 : 0);
        readout.innerHTML = '<span class="phase">' + names[phase % 8] + '</span>';
      }
      if (draw === pendulum) readout.innerHTML = `<i>右边一个来回</i><strong>${period(current).toFixed(3)}</strong> 秒`;
      if (draw === phyllotaxis) {
        // 以半度为单位，计算最少转几步才能转过整数圈。
        let a = 720, b = current * 2;
        while (b) [a, b] = [b, a % b];
        readout.innerHTML = `<i>右图共有</i><strong>${Math.min(flowers ? 180 : 13, 720 / a)}</strong> 个方向`;
      }
      if (draw === dispersion) {
        const spread = (refract(current, 5).out - refract(current, 0).out) / rad;
        readout.innerHTML = `<i>红紫光夹角</i><strong>${spread.toFixed(1)}°</strong>`;
      }
      time = 0;
      paint();
    };
    input.oninput();
    if (draw === moon && !lunar.complete) lunar.decode().then(() => { if (art.isConnected) paint(); });
    if (draw === pendulum) animate(art, dt => { time += dt; paint(); });
    else if (!reducedMotion.matches) {
      const replay = document.createElement("button");
      replay.textContent = "↻";
      replay.ariaLabel = "重播实验 Replay";
      replay.onclick = () => trace();
      art.querySelector("figcaption").append(replay);
      if (draw === thunder) input.onchange = () => trace();
      whenVisible(art, () => trace(800));
    }
    function trace(delay = 0) {
      entrance?.disconnect();
      cancelAnimationFrame(frame);
      const start = performance.now() + delay;
      function stepFrame(now) {
        if (!art.isConnected) return;
        const progress = Math.max(0, Math.min(1, (now - start) / (draw === thunder ? 3600 : 1200)));
        paint(progress);
        if (progress < 1) frame = requestAnimationFrame(stepFrame);
      }
      stepFrame(start);
    }
  }

  function dot(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
  }
  function line(ctx, color, width, ...points) {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  const period = length => 2 * Math.PI * Math.sqrt(length / 9.81);

  function shadow(ctx, angle, {progress}) {
    const a = angle * rad, end = 60 + 72 / Math.tan(a);
    const x = 60 - 47 * Math.cos(a), y = 73 - 47 * Math.sin(a);
    const sand = ctx.createLinearGradient(0, 116, 0, 174);
    sand.addColorStop(0, "#edd096");
    sand.addColorStop(1, "#fff3ce");
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.ellipse(104, 145, 99, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    dot(ctx, x, y, 18, "#ffdf853d");
    dot(ctx, x, y, 12, "#ffbd38");
    line(ctx, "#df9028", 1.8, x, y, 60, 73, 60 + (end - 60) * progress, 73 + 72 * progress);
    line(ctx, "#635342", 6, 60, 145, 60 + (end - 60) * progress, 145);
    line(ctx, "#a93723", 8, 60, 73, 60, 145);
    ctx.fillStyle = "#fff8ed";
    for (let y = 79; y < 145; y += 16) ctx.fillRect(56, y, 8, 7);
    ctx.fillStyle = ink;
    ctx.fillText("1 米", 20, 117);
  }

  function thunder(ctx, meters, {progress}) {
    const x = 180 - meters / 20, front = x + 153 * progress;
    const sky = ctx.createLinearGradient(0, 8, 0, 177);
    sky.addColorStop(0, "#424b72");
    sky.addColorStop(.74, "#ada9cc");
    sky.addColorStop(.75, "#4a98ab");
    sky.addColorStop(1, "#245676");
    ctx.fillStyle = sky;
    ctx.beginPath();
    ctx.roundRect(5, 8, 198, 169, 12);
    ctx.fill();
    for (let i = 0; i < 8; i++) line(ctx, "#b4e2f5aa", 1.5, 14 + i * 22, 146 + i%3*9, 26 + i * 22, 146 + i%3*9);
    line(ctx, "#444259", 14, 162, 157, 179, 145, 196, 151);
    line(ctx, "#fff6e5", 13, 180, 107, 180, 141);
    ctx.fillStyle = "#bc4735";
    ctx.fillRect(173, 119, 14, 8);
    line(ctx, "#752b29", 4, 171, 101, 180, 94, 189, 101);
    ctx.save();
    ctx.shadowColor = "#fff1aa";
    ctx.shadowBlur = 16;
    line(ctx, "#fffcd3", 3, x + 6, 37, x - 9, 62, x + 3, 60, x - 8, 83, x + 6, 80, x, 109);
    dot(ctx, 180, 107, 5, "#fff799");
    ctx.restore();
    line(ctx, "#fff8ce", 1, x, 109, 180, 109);
    for (let i = 0; i < 3 && front < 180; i++) {
      const right = front - i * 6;
      if (right <= x) continue;
      ctx.beginPath();
      ctx.arc(right - 21, 109, 21, -.75, .75);
      ctx.strokeStyle = "#113750";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    if (front >= 180) {
      dot(ctx, 180, 107, 14, "#fff1a04a");
      ctx.fillStyle = "#fff";
      ctx.font = 'bold 15px "Microsoft YaHei", sans-serif';
      ctx.fillText("雷声到了", 73, 31);
    }
  }

  function cellSize(ctx, n, {progress}) {
    ctx.save();
    ctx.translate(104, 86);
    const size = 23 * n * progress;
    ctx.scale(size, size);
    for (const [color, points] of [
      ["#a0bf89", [-.8,-.45, .2,-.15, .2,.85, -.8,.55]],
      ["#568362", [.2,-.15, .8,-.55, .8,.45, .2,.85]],
      ["#e3e9bd", [-.8,-.45, -.2,-.85, .8,-.55, .2,-.15]]
    ]) {
      line(ctx, "#345f48", .04 / n, ...points, ...points.slice(0, 2));
      ctx.fillStyle = color;
      ctx.fill();
    }
    for (let i = 1; i < n; i++) {
      const t = i / n, x = -.8 + t, y = -.45 + .3 * t;
      line(ctx, "#325d46", .03 / n, x,y+1, x,y, x+.6,y-.4);
      line(ctx, "#325d46", .03 / n, -.8,-.45+t, .2,-.15+t, .8,-.55+t);
      const u = .6*t, v = -.4*t;
      line(ctx, "#325d46", .03 / n, -.8+u,-.45+v, .2+u,-.15+v, .2+u,.85+v);
    }
    ctx.restore();
    ctx.textAlign = "center";
    ctx.font = "16px sans-serif";
    ctx.fillText(`表面积 ${6*n*n} · 体积 ${n**3}`, 104, 188);
  }

  const lunar = new Image();
  lunar.src = "art/lunar.webp";

  function moon(ctx, angle, {fixed, progress}) {
    const a = angle * rad * progress;
    ctx.save();
    ctx.translate(104, 100);
    if (fixed) {
      ctx.beginPath();
      ctx.arc(0, 0, 67, 0, 2 * Math.PI);
      ctx.strokeStyle = "#928977";
      ctx.stroke();
      const earth = ctx.createRadialGradient(10, -6, 0, 0, 0, 21);
      earth.addColorStop(0, "#469b9c");
      earth.addColorStop(1, "#132d46");
      dot(ctx, 0, 0, 20, earth);
      ctx.fillStyle = "#fff";
      ctx.fillText("地球", -14, 5);
      ctx.fillStyle = ink;
      ctx.fillText("阳光", 72, -47);
      for (const y of [-28, 0, 28]) line(ctx, "#995d2f", 1.6, 97,y, 83,y, 89,y-4, 83,y, 89,y+4);
      ctx.translate(67 * Math.cos(a), -67 * Math.sin(a));
    } else if (a > Math.PI) ctx.scale(-1, 1);
    // 亮面边界的投影是半个椭圆。俯视图中朝向太阳的一半始终被照亮。
    const r = fixed ? 12 : 71;
    const k = fixed ? 0 : Math.cos(a);
    const night = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    night.addColorStop(0, "#374354");
    night.addColorStop(1, "#101f2e");
    dot(ctx, 0, 0, r, night);
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI/2, Math.PI/2);
    ctx.ellipse(0, 0, r * Math.abs(k), r, 0, Math.PI/2, -Math.PI/2, k >= 0);
    ctx.clip();
    ctx.fillStyle = "#fff2d2";
    ctx.fillRect(-r, -r, 2*r, 2*r);
    if (!fixed && lunar.naturalWidth) {
      // 亏月只翻转亮面边界，月海的位置不随月相左右翻转。
      if (a > Math.PI) ctx.scale(-1, 1);
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(lunar, -r, -r, 2*r, 2*r);
      ctx.globalCompositeOperation = "source-over";
      const limb = ctx.createRadialGradient(0, 0, r*.65, 0, 0, r);
      limb.addColorStop(0, "#ffecbd26");
      limb.addColorStop(1, "#59443057");
      ctx.fillStyle = limb;
      ctx.fillRect(-r, -r, 2*r, 2*r);
    }
    ctx.restore();
  }

  function pendulum(ctx, length, {time, fixed}) {
    const angle = 10 * rad * Math.cos(2 * Math.PI * time / period(length)), r = length * 130;
    const x = 80 + r * Math.sin(angle), y = 18 + r * Math.cos(angle);
    const color = fixed ? "#357769" : "#235075";
    const beam = ctx.createLinearGradient(0, 4, 0, 17);
    beam.addColorStop(0, "#a46d36");
    beam.addColorStop(.3, "#efd095");
    beam.addColorStop(1, "#754221");
    ctx.fillStyle = beam;
    ctx.fillRect(26, 4, 108, 12);
    for (const bolt of [32, 128]) dot(ctx, bolt, 10, 2, "#60503c");
    ctx.setLineDash([3, 4]);
    line(ctx, "#a59e90", 1, 80, 18, 80, 191);
    ctx.beginPath();
    ctx.arc(80, 18, r, 80 * rad, 100 * rad);
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.setLineDash([]);
    line(ctx, "#59432c", 2, 80, 18, x, y);
    line(ctx, "#dabc7c", .8, 79.6, 18, x-.4, y);
    dot(ctx, 80, 16, 5, "#795629");
    dot(ctx, 80, 16, 3, "#ffe3a5");
    dot(ctx, 80, 18, 1.6, ink);
    const shade = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, 12);
    shade.addColorStop(0, "#e5f1ed");
    shade.addColorStop(.58, color);
    shade.addColorStop(1, "#142f36");
    dot(ctx, x, y, 11, shade);
    dot(ctx, x-4, y-5, 1.5, "#ffffffcc");
  }

  // 光线在镜内与两侧法线所成的锐角之和为 60°。
  function refract(angle, index) {
    const n = 1.62 + .01 * index;
    const a = Math.asin(Math.sin(angle * rad) / n);
    return {a, out: Math.asin(n * Math.sin(60 * rad - a)) - 30 * rad};
  }

  function dispersion(ctx, angle, {width, progress}) {
    const normal = 30 * rad, slope = Math.sqrt(3);
    const top = 78 - 37 * slope;
    const glass = ctx.createLinearGradient(82, 62, 188, 164);
    glass.addColorStop(0, "#417e98bf");
    glass.addColorStop(.17, "#b7dde4dc");
    glass.addColorStop(.45, "#ffffffab");
    glass.addColorStop(.52, "#d0edf0cc");
    glass.addColorStop(.86, "#75a9babe");
    glass.addColorStop(1, "#d3f2ef");
    ctx.fillStyle = glass;
    const base = top + 83 * slope;
    line(ctx, "#47727b", 6, 56, base, 218, base);
    line(ctx, "#305463", 1.3, 137, top, 220, base, 54, base, 137, top);
    ctx.fill();
    ctx.fillStyle = ink;
    line(ctx, "#fffef8cc", 1.7, 137, top+5, 215, base-3, 59, base-3, 137, top+5);
    ctx.font = "22px sans-serif";
    ctx.fillText("三棱镜", 104, 187);
    ctx.fillText("白光", 6, 77);
    ctx.setLineDash([4, 4]);
    line(ctx, "#746553", 1, 22, 78 - 78 / slope, 136, 78 + 36 / slope);
    ctx.setLineDash([]);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width * progress, 200);
    ctx.clip();
    const start = 78 + 86 * Math.tan(angle * rad - normal);
    line(ctx, "#566260", 5, 14, start, 100, 78);
    line(ctx, "white", 3.4, 14, start, 100, 78);
    ctx.beginPath();
    ctx.lineWidth = 1.8;
    ctx.arc(100, 78, 26, Math.PI + normal - angle * rad, Math.PI + normal);
    ctx.strokeStyle = red;
    ctx.stroke();
    // 两次用斯涅尔定律。出射点是折射光线与右侧镜面的交点。
    ["#bc3428", "#dd7324", "#d6a019", "#31805c", blue, "#734593"].forEach((color, i) => {
      const {a, out} = refract(angle, i);
      const m = Math.tan(normal - a);
      const x = 100 + 74 / (1 - m / slope), y = 78 + (x - 100) * m;
      const end = y + (300 - x) * Math.tan(out);
      line(ctx, color, 1, 100, 78, x, y);
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      line(ctx, color, 2.8, x, y, 300, end);
      ctx.shadowBlur = 0;
      ctx.fillStyle = i ? "#562976" : "#9c251b";
      if (i === 0 || i === 5) {
        const yLabel = end + (i ? 19 : -9), label = i ? "紫" : "红";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fffdf5";
        ctx.strokeText(label, 294, yLabel);
        ctx.fillText(label, 294, yLabel);
      }
    });
    ctx.restore();
  }

  function leaf(ctx, i) {
    const blade = new Path2D();
    blade.moveTo(0, -8);
    blade.bezierCurveTo(-19, -31, -33, -72, 0, -96);
    blade.bezierCurveTo(32, -74, 19, -33, 0, -8);
    const wash = ctx.createLinearGradient(0, -9, 2, -96);
    wash.addColorStop(0, "hsl(166 42% 15%)");
    wash.addColorStop(.55, `hsl(${154 - i*3} 35% ${28 + i*2}%)`);
    wash.addColorStop(.92, `hsl(${115 - i*2} 34% ${54 + i*2}%)`);
    wash.addColorStop(1, "#ca6d4c");
    ctx.fillStyle = wash;
    ctx.save();
    ctx.shadowColor = "#17342245";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    ctx.fill(blade);
    ctx.restore();
    ctx.strokeStyle = "#fbf5d9cc";
    ctx.lineWidth = .65;
    ctx.stroke(blade);
    ctx.save();
    ctx.clip(blade);
    const ridge = ctx.createLinearGradient(-20, 0, 20, 0);
    ridge.addColorStop(0, "#18381c66");
    ridge.addColorStop(.44, "#48844715");
    ridge.addColorStop(.54, "#d9f6c34f");
    ridge.addColorStop(1, "#ffffdd00");
    ctx.fillStyle = ridge;
    ctx.fillRect(-23, -96, 46, 90);
    for (let j = 0; j < 7; j++) {
      const y = -19 - 9*j;
      ctx.beginPath();
      ctx.moveTo(-22, y-23);
      ctx.quadraticCurveTo(-14, y-9, 0, y);
      ctx.quadraticCurveTo(15, y-11, 20, y-26);
      ctx.strokeStyle = "#fcffe04a";
      ctx.lineWidth = .5;
      ctx.stroke();
    }
    ctx.restore();
    line(ctx, "#ebe6ad", .8, 0, 0, 0, -90);
  }

  function phyllotaxis(ctx, angle, {width, progress, flowers}) {
    const count = flowers ? 180 : 13;
    ctx.save();
    ctx.translate(width / 2, 100);
    for (let i = 0; i < count * progress; i++) {
      if (flowers) {
        const r = 6.8 * Math.sqrt(count - i);
        const bud = ctx.createRadialGradient(-1, -r-1, 0, 0, -r, 5);
        bud.addColorStop(0, i < 30 ? "#fff084" : "#fdb53e");
        bud.addColorStop(.6, i < 30 ? "#d9790b" : "#a2510d");
        bud.addColorStop(1, "#592410");
        dot(ctx, 0, -r, 4.8, bud);
        ctx.strokeStyle = "#72482099";
        ctx.lineWidth = .6;
        ctx.stroke();
      } else {
        ctx.save();
        const growth = Math.min(1, count * progress - i);
        const size = (1 - i * .064) * (1 - (1 - growth) ** 2);
        ctx.scale(size, size);
        leaf(ctx, i);
        ctx.restore();
      }
      ctx.rotate(angle * rad);
    }
    ctx.restore();
    if (!flowers) {
      dot(ctx, width/2, 100, 2, "#8b8a39");
      const sweep = angle * rad * Math.max(0, Math.min(1, count * progress - 1));
      ctx.beginPath();
      ctx.arc(width / 2, 100, 69, -Math.PI / 2, sweep - Math.PI / 2);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#fffcf0";
      ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = red;
      ctx.stroke();
    }
  }

  function showModel(T, art, card) {
    const readout = $(".readout");
    let renderer;
    try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true }); }
    catch { return; }
    const width = Math.min(art.clientWidth || 560, 560) * devicePixelRatio;
    renderer.setSize(width, width * 5 / 8, false);
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", card.title + "，拖动或按方向键旋转");
    const caption = document.createElement("figcaption");
    art.replaceChildren(canvas, caption);
    const scene = new T.Scene(), model = new T.Group();
    const camera = new T.OrthographicCamera(-2.4, 2.4, 1.5, -1.5, .1, 10);
    camera.position.z = 5;
    const light = new T.DirectionalLight(0xfff5da, 2.75);
    light.position.set(-3, 5, 4);
    const rim = new T.DirectionalLight(0xffdfa7, 1.55);
    rim.position.set(2, 3, -4);
    scene.add(rim);
    scene.add(model, light, new T.HemisphereLight(0xfff8e7, 0xd8b993, 1.65));
    const render = () => renderer.render(scene, camera);
    const vec = (x, y, z = 0) => new T.Vector3(x, y, z);
    const material = color => new T.MeshStandardMaterial({ color, roughness: .36 });
    function ball(point, size, color) {
      const mesh = new T.Mesh(new T.SphereGeometry(size, 36, 24), material(color));
      mesh.position.copy(point);
      model.add(mesh);
      return mesh;
    }
    function rod(a, b, radius, color) {
      const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius, a.distanceTo(b), 12), material(color));
      mesh.position.lerpVectors(a, b, .5);
      mesh.quaternion.setFromUnitVectors(vec(0, 1), b.clone().sub(a).normalize());
      model.add(mesh);
    }
    function dispose(group) {
      group.traverse(obj => {
        if (obj.geometry) {
          obj.geometry.dispose();
          obj.material.uniforms?.land?.value.dispose();
          obj.material.dispose();
        }
      });
      group.clear();
    }
    let stop;
    closeModel = () => { stop?.(); dispose(scene); renderer.dispose(); };

    function methane() {
      readout.innerHTML = "<i>H–C–H</i><strong>≈ 109.5°</strong>";
      art.classList.add("compare", "methane");
      canvas.insertAdjacentHTML("beforebegin", `<div>结构式
        <svg viewBox="0 0 200 200" aria-label="碳与四个氢分别成键">
          <path stroke="#67554b" stroke-width="3" d="M100 46V80M100 120V154M46 100H80M120 100H154"/>
          <g font-family="Georgia,serif" font-size="30" text-anchor="middle" fill="#97532f">
            <text x="100" y="38">H</text><text x="100" y="184">H</text>
            <text x="26" y="110">H</text><text x="174" y="110">H</text>
            <text x="100" y="110" fill="#2b2620">C</text>
          </g>
        </svg></div>`);
      const spatial = document.createElement("div");
      spatial.textContent = "空间模型";
      caption.before(spatial);
      spatial.append(canvas);
      caption.textContent = "拖动右图，看看四个橙色的氢原子怎样围住中间的碳原子。";
      const s = Math.SQRT2;
      const atoms = [vec(-s, 1), vec(s, 1), vec(0, -1, s), vec(0, -1, -s)];
      ball(vec(0, 0), .26, 0x39302a);
      atoms.forEach((p, i) => {
        p.multiplyScalar(.68);
        ball(p, .185, 0xd0824a);
        rod(vec(0, 0), p, .042, 0x67554b);
        for (const q of atoms.slice(0, i)) {
          const edge = new T.Line(new T.BufferGeometry().setFromPoints([p, q]),
            new T.LineDashedMaterial({ color: 0x976341, dashSize: .05, gapSize: .04 }));
          model.add(edge.computeLineDistances());
        }
      });
      const half = Math.atan(s);
      model.add(new T.Mesh(new T.TorusGeometry(.49, .015, 8, 64, 2 * half),
        new T.MeshBasicMaterial({ color: red })).rotateZ(Math.PI / 2 - half));
      model.rotation.set(.24, -.46, 0);
    }

    function solids() {
      readout.innerHTML = "<i>V − E + F</i><strong>2</strong>";
      const shapes = [
        ["正四面体", T.TetrahedronGeometry, 3], ["正方体", T.BoxGeometry, 4],
        ["正八面体", T.OctahedronGeometry, 3], ["正十二面体", T.DodecahedronGeometry, 5],
        ["正二十面体", T.IcosahedronGeometry, 3]
      ];
      caption.innerHTML = `<select aria-label="拖动旋转，选择正多面体">${shapes.map(([name]) =>
        `<option>${name}</option>`).join("")}</select><output></output>`;
      const select = caption.querySelector("select");
      select.selectedIndex = 1;
      model.rotation.set(.42, -.62, 0);
      select.onchange = () => {
        dispose(model);
        const [, Shape, sides] = shapes[select.selectedIndex];
        const geometry = Shape === T.BoxGeometry ? new Shape(1.38, 1.38, 1.38) : new Shape(1.2);
        model.add(new T.Mesh(geometry, material(0xe2aa48)));
        const edges = new T.EdgesGeometry(geometry);
        const positions = edges.attributes.position, points = new Map();
        for (let i = 0; i < positions.count; i += 2) {
          const a = vec().fromBufferAttribute(positions, i), b = vec().fromBufferAttribute(positions, i + 1);
          rod(a, b, .013, 0x60421d);
          for (const p of [a, b]) points.set(p.toArray().join(), p);
        }
        edges.dispose();
        points.forEach(p => ball(p, .037, 0x4b2a19));
        const v = points.size, e = positions.count / 2, f = 2 * e / sides;
        caption.querySelector("output").textContent = `顶点 ${v} − 棱 ${e} + 面 ${f} = ${v - e + f}`;
        render();
      };
      select.onchange();
    }

    function earth() {
      art.classList.add("earth");
      caption.innerHTML = `<select aria-label="观察纬度">
        <option value="0">赤道</option>
        <option value="45">北纬 45°</option><option value="-45">南纬 45°</option>
        <option value="70">北纬 70°</option><option value="-70">南纬 70°</option>
      </select><span>向右拖动自转 · 地轴倾角约 23.5°</span><output></output>`;
      const latitude = caption.querySelector("select");
      const status = caption.querySelector("output");
      // 物体坐标中的经纬线随球转，世界坐标中的晨昏线固定。
      const land = new T.TextureLoader().load(window.LAND, () => { if (art.isConnected) render(); });
      model.add(new T.Mesh(new T.SphereGeometry(1.13, 96, 64), new T.ShaderMaterial({
        uniforms: { land: { value: land } },
        vertexShader: `varying vec3 local;
          varying float sun, facing;
          void main() {
            local = normal;
            facing = (normalMatrix * normal).z;
            sun = -(modelMatrix * vec4(normal, 0.)).x;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }`,
        fragmentShader: `uniform sampler2D land;
          varying vec3 local;
          varying float sun, facing;
          void main() {
            vec3 p = normalize(local);
            vec2 uv = vec2(atan(p.x,p.z), asin(clamp(p.y,-1.,1.))) / vec2(6.2831853,3.14159265);
            float coast = texture2D(land, uv + .5).r;
            vec3 terrain = mix(vec3(.34,.60,.34), vec3(.86,.75,.45), smoothstep(.1,.18,abs(uv.y)));
            terrain = mix(terrain, vec3(.91,.94,.88), smoothstep(.26,.42,abs(uv.y)));
            vec3 surface = mix(vec3(.075,.44,.61), terrain, coast);
            float day = smoothstep(-.015,.015,sun);
            vec3 color = mix(vec3(.035,.088,.17) + surface*.14, surface*(.68+.48*max(sun,0.)),day);
            vec2 grid = uv*vec2(12.,6.);
            vec2 d = abs(fract(grid+.5)-.5)/fwidth(grid);
            float line = 1.-smoothstep(.1,.95,min(d.x,d.y));
            color = mix(color,vec3(.80,.96,.94),abs(p.y)<.005 ? .72 : .25*line);
            float edge = 1.-max(0.,facing);
            gl_FragColor = vec4(color + vec3(.16,.32,.36)*pow(edge,4.),1.);
          }`
      })));
      const tilt = 23.5 * rad;
      model.rotation.order = "ZYX";
      model.rotation.z = -tilt;
      rod(vec(0, -1.5), vec(0, 1.5), .018, red);
      const axis = new T.Line(new T.BufferGeometry().setFromPoints([vec(0, -1.13), vec(0, 1.13)]),
        new T.LineDashedMaterial({ color: red, dashSize: .06, gapSize: .04, depthTest: false }));
      axis.rotation.z = -tilt;
      axis.renderOrder = 1;
      scene.add(axis.computeLineDistances());
      for (let y of [-.5, 0, .5]) {
        scene.add(new T.ArrowHelper(vec(1, 0), vec(-2.22, y), .85, 0xa35920, .16, .1));
      }
      const point = ball(vec(0, 0, 1.14), .064, red);
      function spin(delta) {
        model.rotation.y += delta;
        const pos = point.getWorldPosition(vec());
        status.textContent = (pos.x < 0 ? "红点在白昼" : "红点在黑夜") + (pos.z < 0 ? "（背面）" : "");
        render();
      }
      latitude.onchange = () => {
        const lat = latitude.value * rad;
        model.rotation.y = -.7;
        point.position.set(0, 1.14 * Math.sin(lat), 1.14 * Math.cos(lat));
        // 北半球冬至，太阳赤纬为 -tilt。极昼和极夜对应整圈和零弧长。
        const cosHour = Math.tan(lat) * Math.tan(tilt);
        const hours = 24 * Math.acos(T.MathUtils.clamp(cosHour, -1, 1)) / Math.PI;
        readout.innerHTML = `<i>北半球冬至当天</i><strong>${+hours.toFixed(1)}</strong> 小时白昼`;
        spin(0);
      };
      latitude.onchange();
      const pause = animate(art, dt => spin(dt * .4));
      stop = pause;
      return delta => { pause(); spin(delta); };
    }

    let rotate = (x, y) => {
      model.rotateOnWorldAxis(vec(0, 1), x);
      model.rotateOnWorldAxis(vec(1, 0), y);
      render();
    };
    if (card.id === "earth") rotate = earth();
    if (card.id === "methane") methane();
    if (card.id === "platonic-solids") solids();
    render();
    canvas.onpointerdown = start => {
      canvas.setPointerCapture(start.pointerId);
      canvas.onpointermove = e => {
        rotate((e.clientX - start.clientX) * .012, (e.clientY - start.clientY) * .012);
        start = e;
      };
    };
    canvas.onlostpointercapture = () => { canvas.onpointermove = null; };
    canvas.onkeydown = e => {
      const step = {ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2]}[e.key];
      if (step) { e.preventDefault(); rotate(...step); }
    };
  }

  function category(card) {
    return '<p class="tag">' + esc(card.subject) + " · " + esc(card.topic) + "</p>";
  }

  function illustration({scene: [sheet, tile, caption], model}, decorative = false) {
    const walk = walks.get(sheet);
    const square = walk || model;
    const row = square && decorative ? walk?.crop[tile] ?? (tile < 3 ? 10 : 90) : Math.floor(tile / 3) * 100;
    const position = (tile % 3) * 50 + "% " + row + "%";
    const alt = decorative ? "" : `role="img" aria-label="${esc(caption)}"`;
    return `<span class="scene${square ? " square" : ""}" ${alt} style="--scene:url(art/${sheet}.webp) ${position}"></span>`;
  }

  function renderGrid() {
    const topic = $("#topic").value;
    const normalize = text => text.toLowerCase().replace(/\u200b|为什么|怎么|如何|[，。、？?]/g, "");
    const terms = normalize($("#search").value).trim().split(/\s+/);
    const walk = walks.has(topic);
    const list = (walk ? CARDS : catalog).filter(c => {
      if (topic && topic !== (walk ? c.scene[0] : c.topic)) return false;
      if (!inSubject(c) || (status !== "all" && statusOf(c) !== status)) return false;
      const en = EN[c.id];
      const text = normalize([c.subject, c.topic, c.title, c.keywords, c.scene[2], c.prompt, c.essence, c.explain,
        c.flowerTitle, c.flowerExplain, volumes.find(([name]) => name === c.subject)[1], en.title, en.scene, en.prompt, en.essence,
        en.explain, en.flowerTitle, en.flowerExplain].join(" "));
      return terms.every(word => text.includes(word));
    });
    const featured = !topic && !$("#search").value && status === "all" && subject === "全部";
    $("#grid").innerHTML = list.map(function (c) {
      return '<a class="card" href="#' + c.id + '" data-id="' + c.id + '" style="--accent:' + c.accent + '">' +
        illustration(c, true) +
        badge(c) +
        category(c) +
        "<h2>" + esc(c.title) + translation(EN[c.id].title) + "</h2>" +
        '<p class="essence">' + esc(c.scene[2]) + translation(EN[c.id].scene) + "</p></a>";
    }).join("");
    $(".desk").hidden = !featured;
    $("#empty").hidden = list.length > 0;
    const due = CARDS.filter(c => statusOf(c) === "due").length;
    const known = CARDS.filter(c => statusOf(c) === "known").length;
    const counts = [CARDS.length, due, known, CARDS.length - due - known];
    for (const option of $("#status-filter").options) option.label = option.text + " · " + counts[option.index];
    $("#due").textContent = due ? " " + due : "";
    $(".back").ariaCurrent = status === "due" ? null : "page";
    $(".review").ariaCurrent = status === "due" ? "page" : null;
    $("#stats").textContent = list.length === CARDS.length ? "" : `找到 ${list.length} 个问题`;
  }

  function clearDetail() {
    entrance?.disconnect();
    closeModel?.();
    closeModel = null;
    $("#detail-view").replaceChildren();
  }

  function reader(card, story) {
    const [name, english, color] = volumes.find(([s]) => s === card.subject);
    const topic = $("#topic").value;
    const walk = walks.has(topic) && card.scene[0] === topic;
    const sequence = walk ? CARDS.filter(c => c.scene[0] === topic) : chapters.get(name);
    const pages = sequence.map(c => [c.id, c.title, EN[c.id].title]);
    if (!walk && name === "生物") pages.unshift(["garden", "浇水实验", "Water the sunflower"]);
    const i = pages.findIndex(([id]) => id === (story ? "garden" : card.id));
    const turn = (offset, label) => pages[i + offset]
      ? `<a href="#${pages[i + offset][0]}">${label}</a>` : '<span></span>';
    return `<nav class="turn" style="--cloth:${color}" aria-label="翻书">
      <b>${walk ? walks.get(topic).name + translation(topic) : name + translation(english)}</b>
      ${turn(-1, "← 上一页")}
      <label class="chapters">目录　${i + 1} / ${pages.length}　▾<select id="contents" aria-label="本册目录">${pages.map(([id, title, en], n) =>
        `<option value="${id}" ${n === i ? "selected" : ""}>${n + 1} / ${pages.length}　${esc(title)} · ${esc(en)}</option>`).join("")}</select></label>
      ${i + 1 < pages.length ? turn(1, "下一页 →") : `<a href="#">${$(".back").textContent} →</a>`}
    </nav>`;
  }

  function renderDetail(card, story) {
    const previous = $("#contents option[selected]")?.index;
    const lastBook = $(".paperbook")?.getBoundingClientRect();
    clearDetail();
    $("#list-view").hidden = true;
    $(".lookup").hidden = true;
    document.title = card.title + " · 知美学习";
    $(".back").textContent = $(".desk").hidden ? "返回目录" : "返回书架";
    var view = $("#detail-view");
    view.hidden = false;
    view.innerHTML = reader(card, story);
    const contents = $("#contents");
    view.dataset.turn = previous == null ? "open" : previous > contents.selectedIndex ? "back" : "forward";
    contents.onchange = () => location.hash = contents.value;
    view.style.setProperty("--cloth", $(".turn").style.getPropertyValue("--cloth"));
    view.style.setProperty("--position", contents.selectedIndex / Math.max(1, contents.length - 1));
    window.scrollTo(0, 0);
    if (story) {
      document.title = "浇水实验 · 知美学习";
      view.insertAdjacentHTML("afterbegin", '<article class="garden"></article>');
      showGarden($(".garden"), reducedMotion);
      return placeBook(view, lastBook, reducedMotion.matches);
    }
    const en = EN[card.id];
    const line = field => esc(card[field]) + translation(en[field]);
    view.insertAdjacentHTML("afterbegin",
      '<article class="detail" style="--accent:' + card.accent + '">' +
      '<div class="steps" role="group" aria-label="阅读方式">' +
      '<button aria-pressed="true">观察' + translation("Explore") + '</button>' +
      '<button aria-pressed="false">讲解' + translation("Explain") + '</button>' +
      '<button aria-pressed="false">选一选' + translation("Quiz") + '</button></div>' +
      '<div class="lead"><div>' + category(card) + "<h2>" + line("title") + "</h2></div>" +
      '<div class="print">' + illustration(card) + '</div>' +
      '<div><p class="essence">' + line("prompt") + '</p></div></div>' +
      '<div class="experiment"><div class="readout"></div><div class="exhibit"><div class="paperbook" aria-hidden="true"></div><figure class="art"></figure></div></div>' +
      '<section class="block" hidden><h3>' + (card.heading ? line("heading") : "原来是这样" + translation("How it works")) + '</h3><p>' + line("essence") + "</p>" +
      '<details class="deeper"><summary>看原理' + translation("Dig deeper") + '</summary><p>' + line("explain") + '</p>' +
      (card.aesthetic ? '<p>' + line("aesthetic") + '</p>' : '') + '</details>' +
      '<details class="sources"><summary>出处<span class="en" lang="en">Sources</span></summary>' +
      card.sources.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join("") +
      '</details>' +
      '<details class="related"><summary>接着问' + translation("Explore more") + '</summary>' +
      card.related.map(id => `<a href="#${id}"><span>${esc(byId.get(id).title)}${translation(EN[id].title)}</span></a>`).join("") + "</details></section>" +
      '<section class="block quiz" hidden><h3>选一选' + translation("Pick one") + '<small>可跳过' + translation("Optional") + '</small></h3>' +
      '<p id="question">' + line("question") + '</p><div class="choices" role="group" aria-labelledby="question">' +
      card.choices.map((label, i) => `<button class="reveal" aria-pressed="false"><b>${String.fromCharCode(65+i)}</b><span>${esc(label)}${translation(en.choices[i])}</span></button>`).join("") +
      '</div><div class="answer" role="status"></div><button class="show-answer">直接看答案' + translation("Show answer") + '</button>' +
      '<div class="practice"><div class="mark">' +
      '<button class="known-btn">已掌握<span class="en" lang="en">Learned</span></button><button class="review-btn">还需复习<span class="en" lang="en">Practice again</span></button>' +
      '</div><p class="mark-note" role="status"></p></div></section></article>');
    const replay = forms[card.form](view.querySelector(".art"), card);
    placeBook(view, lastBook, reducedMotion.matches);

    const steps = view.querySelectorAll(".steps button");
    const panels = view.querySelectorAll(".lead, .block");
    steps.forEach((button, i) => button.onclick = () => {
      steps.forEach((step, j) => {
        step.ariaPressed = i === j;
        panels[j].hidden = i !== j;
      });
      if (i === 1 && $(".experiment").offsetWidth) replay?.();
    });
    const options = view.querySelectorAll(".reveal");
    const answer = view.querySelector(".answer");
    const show = view.querySelector(".show-answer");
    function respond(i) {
      const reveal = i == null;
      const correct = reveal || i === card.correct;
      const selected = options[i ?? card.correct];
      options.forEach(button => button.ariaPressed = button === selected);
      answer.classList.toggle("correct", correct);
      const field = correct ? "answer" : "hint";
      const letter = selected.querySelector("b").textContent;
      const [zh, english] = reveal ? ["答案 " + letter, "Answer " + letter + "."]
        : correct ? ["答对了！", "Correct!"] : ["再选一次", "Try again."];
      answer.innerHTML = '<strong>' + zh + '</strong> ' + esc(card[field]) + translation(english + " " + en[field]);
      if (reveal) selected.focus({preventScroll:true});
      show.hidden = correct;
      const pore = view.querySelector(".art .narrow");
      if (pore && !pore.getClientRects().length) {
        answer.insertAdjacentHTML("afterbegin", `<svg class="plate" aria-hidden="true" viewBox="204 50 80 80">${pore.outerHTML}</svg>`);
      }
      if (!reducedMotion.matches) {
        if (replay) whenVisible(view.querySelector(".art svg, .art canvas"), replay);
        answer.animate([{opacity:0, transform:"translateY(-5px)"}, {opacity:1, transform:"none"}], 230);
        selected.querySelector("b").animate({transform:["scale(.75)", "scale(1.15)", "scale(1)"]}, 260);
      }
    }
    options.forEach((button, i) => button.onclick = () => respond(i));
    show.onclick = () => respond();
    function updateMark() {
      const record = state[card.id];
      for (const button of view.querySelectorAll(".mark button")) {
        button.ariaPressed = button.classList.contains(record?.mark + "-btn");
      }
      if (record) view.querySelector(".mark-note").textContent =
        "建议复习日期　" + new Date(record.due).toLocaleDateString("zh-CN");
    }
    updateMark();
    view.querySelector(".mark").onclick = e => {
      const button = e.target.closest("button");
      if (!button) return;
      const mark = button.matches(".known-btn") ? "known" : "review";
      const previous = state[card.id];
      const step = mark === "known" && previous?.mark === "known"
        ? Math.min(previous.step + 1, INTERVALS.length - 1) : 0;
      state[card.id] = {mark, step, due: Date.now() + INTERVALS[step] * DAY};
      save();
      updateMark();
    };
  }

  async function navigate() {
    const story = location.hash === "#garden";
    const card = byId.get(story ? "wilt" : location.hash.slice(1));
    if (card) {
      if (!$("#list-view").hidden) listY = scrollY;
      else if (!reducedMotion.matches) {
        const target = location.hash;
        await foldScene();
        if (target !== location.hash) return;
      }
      renderDetail(card, story);
    } else {
      clearDetail();
      document.title = homeTitle;
      $(".back").textContent = "书架";
      $("#detail-view").hidden = true;
      $("#list-view").hidden = false;
      $(".lookup").hidden = false;
      renderGrid();
      window.scrollTo(0, listY);
    }
  }

  function resetList(filter) {
    subject = "全部";
    $("#search").value = "";
    listY = 0;
    renderFilters();
    $("#status-filter").value = status = filter;
    if (location.hash) location.hash = "";
    else { renderGrid(); window.scrollTo(0, 0); }
  }
  $(".back").onclick = () => {
    if (location.hash) location.hash = "";
    else resetList("all");
  };
  $(".review").onclick = () => resetList("due");
  $("#empty button").onclick = () => resetList("all");
  $("#topic").onchange = renderGrid;
  $("#search").oninput = renderGrid;

  $("#subject-filter").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    subject = b.dataset.subject; renderFilters(); renderGrid();
  });
  $("#status-filter").onchange = function () {
    status = this.value;
    renderGrid();
  };
  const readerView = $("#detail-view");
  function turnBy(step) {
    const menu = $("#contents");
    const target = menu.options[menu.selectedIndex + step];
    if (target) location.hash = target.value;
  }
  document.addEventListener("keydown", e => {
    if (readerView.hidden || e.altKey || e.ctrlKey || e.metaKey || e.target.matches("input,select,canvas")) return;
    if (e.key === "ArrowRight") turnBy(1);
    if (e.key === "ArrowLeft") turnBy(-1);
  });
  readerView.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button || e.target.closest("button,a,select,input,summary,canvas[tabindex]")) return;
    readerView.setPointerCapture(e.pointerId);
    readerView.onpointerup = end => {
      const dx = end.clientX - e.clientX;
      if (Math.abs(dx) > Math.max(48, 2 * Math.abs(end.clientY - e.clientY))) turnBy(dx < 0 ? 1 : -1);
    };
    readerView.onlostpointercapture = () => readerView.onpointerup = null;
  });

  history.scrollRestoration = "manual";
  window.addEventListener("hashchange", navigate);
  renderFilters();
  navigate();
})();
