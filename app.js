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
  const byId = new Map(CARDS.map(card => [card.id, card]));
  const first = ["phyllotaxis", "earth", "dispersion", "moon"];
  const catalog = first.map(id => byId.get(id)).concat(
    topics.filter(card => !first.includes(card.id)), CARDS.filter(card => !science.includes(card.subject)));
  const homeTitle = document.title;
  let listY = 0;
  let closeModel;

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
    for (const name of names) menu.add(new Option(name));
  }

  const forms = {
    diagram(art, card) { art.innerHTML = card.svg; },
    "interactive-2d": drawExperiment,
    "scene-3d"(art, card, detail) {
      art.innerHTML = card.svg;
      if (detail) import("three").then(THREE => {
        if (art.isConnected) showModel(THREE, art, card);
      });
    }
  };

  const rad = Math.PI / 180, ink = "#2b2620", red = "#b03a2e", blue = "#3a6ea5";
  const experiments = {
    moon: { label: "从新月起转过", unit: "°", min: 0, max: 360, step: 15, value: 60, draw: moon },
    "cell-size": { label: "棱长", unit: "", min: 1, max: 4, step: 1, value: 2, reference: 1, draw: cellSize },
    pendulum: { label: "摆长", unit: " 米", min: .25, max: 1.25, step: .05, value: 1, reference: .25, draw: pendulum },
    dispersion: { label: "入射角", unit: "°", min: 49, max: 72, step: 1, value: 65, reference: 52, draw: dispersion },
    phyllotaxis: { label: "发散角", unit: "°", min: 90, max: 180, step: .5, value: 137.5, reference: 120, draw: phyllotaxis }
  };

  let leafAngle = experiments.phyllotaxis.value, illustrated = false;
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

  function drawExperiment(art, card, detail) {
    if (!detail && card.svg) return forms.diagram(art, card);
    const {label, unit, min, max, step, value, reference, draw} = experiments[card.id];
    if (art.classList.contains("specimen")) return previewLeaves(art);
    const pair = detail || draw === pendulum;
    art.classList.add(card.id);
    if (pair) art.classList.add("compare");
    let time = 0, flowers = false;
    function sample(initial, fixed) {
      const cell = document.createElement("div");
      cell.innerHTML = '<span></span><canvas height="600"></canvas>';
      art.append(cell);
      const canvas = cell.querySelector("canvas");
      const width = draw === pendulum ? 160 : draw === dispersion || !detail ? 320 : 208;
      canvas.width = width * 3;
      const ctx = canvas.getContext("2d");
      ctx.scale(3, 3);
      ctx.font = '14px "Microsoft YaHei", sans-serif';
      ctx.lineCap = "round";
      if (draw === pendulum) cell.insertAdjacentHTML("beforeend", "<b></b>");
      function set(n) {
        cell.firstChild.textContent = draw === moon ? (fixed ? "俯看月球轨道" : "从地球看月相") :
          (fixed ? "固定 " : "") + (draw === cellSize ? "棱长 " : "") + n + unit;
        if (draw === pendulum) cell.lastChild.textContent = "周期 " + period(n).toFixed(3) + " 秒";
      }
      set(initial);
      return {set, paint(n, progress) {
        ctx.clearRect(0, 0, width, 200);
        ctx.fillStyle = ink;
        draw(ctx, n, {time, fixed, width, progress, flowers, detail});
      }};
    }
    const left = pair && sample(reference, true);
    const right = sample(value, false);
    let current = value;
    function paint(progress = 1) {
      if (left) left.paint(reference ?? current, progress);
      right.paint(current, progress);
    }
    if (!detail) return paint();
    art.insertAdjacentHTML("beforeend", `<figcaption>
      <label for="parameter">${label} <output></output></label>
      <input id="parameter" type="range" min="${min}" max="${max}" step="${step}" value="${value}">
    </figcaption>`);
    const input = art.querySelector("input");
    if (draw === phyllotaxis) input.value = leafAngle;
    const readout = $(".readout");
    let frame;
    if (draw === phyllotaxis) {
      art.querySelector("figcaption").insertAdjacentHTML("afterbegin",
        '<select aria-label="观察对象"><option>叶片</option><option>向日葵花盘</option></select>');
      art.querySelector("select").onchange = function () {
        flowers = this.selectedIndex === 1;
        $(".lead .essence").textContent = flowers ? card.flowerPrompt : card.prompt;
        $(".block h3").textContent = flowers ? card.flowerHeading : card.heading;
        $(".block p").textContent = flowers ? card.flowerExplain : card.explain;
        input.oninput();
        if (!reducedMotion.matches) trace();
      };
    }
    input.oninput = () => {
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
      if (draw === pendulum) readout.innerHTML = `<i>T = 2π√(L/g)</i><strong>${period(current).toFixed(3)}</strong> 秒`;
      if (draw === phyllotaxis) {
        leafAngle = current;
        // 以半度为单位，计算最少转几步才能转过整数圈。
        let a = 720, b = current * 2;
        while (b) [a, b] = [b, a % b];
        readout.innerHTML = `<i>回到原方向</i><strong>${720 / a}</strong> 步`;
      }
      if (draw === dispersion) {
        const spread = (refract(current, 5).out - refract(current, 0).out) / rad;
        readout.innerHTML = `<i>红紫光夹角</i><strong>${spread.toFixed(1)}°</strong>`;
      }
      time = 0;
      paint();
    };
    input.oninput();
    if (draw === pendulum) animate(art, dt => { time += dt; paint(); });
    else if (!reducedMotion.matches) trace();
    function trace() {
      const start = performance.now();
      function stepFrame(now) {
        if (!art.isConnected) return;
        const progress = Math.min(1, (now - start) / 1200);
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
    ctx.fillText(`表面积 ${6*n*n} · 体积 ${n**3}`, 104, 194);
  }

  function moon(ctx, angle, {fixed, progress}) {
    const a = angle * rad * progress, light = "#edc76d", dark = "#294551";
    ctx.save();
    ctx.translate(104, 100);
    if (fixed) {
      ctx.beginPath();
      ctx.arc(0, 0, 67, 0, 2 * Math.PI);
      ctx.strokeStyle = "#928977";
      ctx.stroke();
      dot(ctx, 0, 0, 20, "#38776d");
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
    dot(ctx, 0, 0, r, dark);
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI/2, Math.PI/2);
    ctx.ellipse(0, 0, r * Math.abs(k), r, 0, Math.PI/2, -Math.PI/2, k >= 0);
    ctx.fillStyle = light;
    ctx.fill();
    ctx.restore();
  }

  function pendulum(ctx, length, {time, fixed}) {
    const angle = 10 * rad * Math.cos(2 * Math.PI * time / period(length)), r = length * 130;
    const x = 80 + r * Math.sin(angle), y = 18 + r * Math.cos(angle);
    const color = fixed ? "#357769" : "#235075";
    for (let i = 47; i < 117; i += 8) line(ctx, "#837664", 1, i, 18, i + 5, 11);
    line(ctx, ink, 2, 43, 18, 117, 18);
    ctx.setLineDash([3, 4]);
    line(ctx, "#a59e90", 1, 80, 18, 80, 191);
    ctx.beginPath();
    ctx.arc(80, 18, r, 80 * rad, 100 * rad);
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.setLineDash([]);
    line(ctx, ink, 1.4, 80, 18, x, y);
    dot(ctx, 80, 18, 3, ink);
    const shade = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, 12);
    shade.addColorStop(0, "#e5f1ed");
    shade.addColorStop(.58, color);
    shade.addColorStop(1, "#142f36");
    dot(ctx, x, y, 11, shade);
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
    glass.addColorStop(0, "#91bbc77a");
    glass.addColorStop(.45, "#ffffffab");
    glass.addColorStop(1, "#78a4ba88");
    ctx.fillStyle = glass;
    const base = top + 83 * slope;
    line(ctx, "#305463", 1.3, 137, top, 220, base, 54, base, 137, top);
    ctx.fill();
    ctx.fillStyle = ink;
    line(ctx, "#fffef8cc", 1.7, 137, top+5, 215, base-3, 59, base-3, 137, top+5);
    ctx.fillText("三棱镜", 116, 181);
    ctx.fillText("白光", 13, 88);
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
      line(ctx, color, 2.8, x, y, 300, end);
      ctx.fillStyle = color;
      if (i === 0) ctx.fillText("红", 294, end - 9);
      if (i === 5) ctx.fillText("紫", 294, end + 19);
    });
    ctx.restore();
  }

  function leaf(ctx, i) {
    const blade = new Path2D();
    blade.moveTo(0, -8);
    blade.bezierCurveTo(-30, -28, -18, -71, 0, -96);
    blade.bezierCurveTo(8, -72, 38, -46, 0, -8);
    const wash = ctx.createLinearGradient(0, -9, 2, -96);
    wash.addColorStop(0, "hsl(166 42% 15%)");
    wash.addColorStop(.55, `hsl(${154 - i*3} 35% ${28 + i*2}%)`);
    wash.addColorStop(1, `hsl(${105 - i*2} 32% ${52 + i*2}%)`);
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
    ctx.fillStyle = "#d4d99542";
    ctx.fillRect(0, -96, 21, 88);
    for (let j = 0; j < 23; j++) {
      const y = -12 - 3.4*j;
      ctx.beginPath();
      ctx.moveTo(-22, y-23);
      ctx.quadraticCurveTo(-14, y-9, 0, y);
      ctx.quadraticCurveTo(15, y-11, 20, y-26);
      ctx.strokeStyle = j%3 ? "#fffaca45" : "#fffaca99";
      ctx.lineWidth = j%3 ? .22 : .48;
      ctx.stroke();
    }
    ctx.restore();
    line(ctx, "#ebe6ad", .8, 0, 0, 0, -90);
  }

  function phyllotaxis(ctx, angle, {width, progress, flowers, detail, scale}) {
    const count = flowers ? 180 : 13;
    ctx.save();
    ctx.translate(width / 2, 100);
    for (let i = 0; i < count * progress; i++) {
      if (flowers) {
        const r = 6.8 * Math.sqrt(count - i);
        dot(ctx, 0, -r, 4.5, `hsl(${31 + i / 12} 65% ${32 + i / 6}%)`);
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
    if (!flowers) dot(ctx, width/2, 100, 2, "#8b8a39");
    if (scale) {
      ctx.save();
      ctx.translate(width / 2, 100);
      for (let i = 0; i <= 180; i += 2) {
        line(ctx, i % 30 ? "#55665c80" : "#325b4e", .55, 0, -102, 0, i % 10 ? -104 : -108);
        if (i < 180) ctx.rotate(2 * rad);
      }
      ctx.rotate((angle - 180) * rad);
      dot(ctx, 0, -104, 2.4, red);
      ctx.restore();
    }
    if (detail && !flowers) {
      const sweep = angle * rad * Math.max(0, Math.min(1, count * progress - 1));
      ctx.beginPath();
      ctx.arc(width / 2, 100, scale ? 99 : 69, -Math.PI / 2, sweep - Math.PI / 2);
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
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    const width = Math.min(art.clientWidth - 28, 560) * devicePixelRatio;
    renderer.setSize(width, width * 5 / 8, false);
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", card.title + "，拖动或按方向键旋转");
    const caption = document.createElement("figcaption");
    art.replaceChildren(canvas, caption);
    const scene = new T.Scene(), model = new T.Group();
    const camera = new T.OrthographicCamera(-2.4, 2.4, 1.5, -1.5, .1, 10);
    camera.position.z = 5;
    const light = new T.DirectionalLight(0xfff5da, 2.4);
    light.position.set(-3, 5, 4);
    scene.add(model, light, new T.HemisphereLight(0xfff8e7, 0xd8b993, 1.65));
    const render = () => renderer.render(scene, camera);
    const vec = (x, y, z = 0) => new T.Vector3(x, y, z);
    const material = color => new T.MeshStandardMaterial({ color });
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
          obj.material.dispose();
        }
      });
      group.clear();
    }
    closeModel = () => { dispose(scene); renderer.dispose(); };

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
      caption.textContent = "拖动右图比较键的方向。墨色为碳，赭色为氢。";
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
      model.add(new T.Mesh(new T.SphereGeometry(1.13, 96, 64), new T.ShaderMaterial({
        vertexShader: `varying vec3 local;
          varying float sun;
          void main() {
            local = normal;
            sun = -(modelMatrix * vec4(normal, 0.)).x;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }`,
        fragmentShader: `varying vec3 local;
          varying float sun;
          void main() {
            vec3 p = normalize(local);
            vec2 grid = vec2(atan(p.x, p.z), asin(p.y)) * 6. / 3.14159265;
            vec2 d = abs(fract(grid + .5) - .5) / fwidth(grid);
            float day = smoothstep(-.008, .008, sun);
            vec3 color = mix(vec3(.10,.21,.23), vec3(.55,.77,.69) + .21 * sun, day);
            vec3 ink = mix(vec3(.39,.57,.53), vec3(.18,.39,.35), day);
            color = mix(color, ink, 1. - smoothstep(.35, 1., min(d.x,d.y)));
            if (abs(p.y) < .009) color = ink;
            gl_FragColor = vec4(color, 1.);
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

  function feature(card) {
    const {min, max, step} = experiments.phyllotaxis;
    return `<section class="feature" style="--accent:${card.accent}">
      <a class="card" data-id="${card.id}" href="#${card.id}">
        ${badge(card)}${category(card)}
        <h2>${esc(card.title)}</h2>
        <p class="essence">相邻两片叶绕茎错开的角度叫发散角。<br>对比 120° 和 137.5°，叶片怎样错开？</p>
        <span class="open">对照观察</span>
      </a>
      <div class="art specimen">
        <canvas width="1200" height="900" aria-label="从茎顶俯看的叶片排列，红弧表示发散角"></canvas>
        <div class="angle">
          <label for="angle">发散角 <output></output></label>
          <input id="angle" type="range" min="${min}" max="${max}" step="${step}" value="${leafAngle}">
          <div>${[90,120,137.5,180].map(n => `<button value="${n}" style="left:${(n-min)/(max-min)*100}%">${n}°</button>`).join("")}</div>
        </div>
      </div>
    </section>`;
  }

  function previewLeaves(art) {
    const ctx = art.querySelector("canvas").getContext("2d");
    const input = art.querySelector("input");
    ctx.scale(4, 4);
    let frame;
    function paint(angle, progress = 1) {
      ctx.clearRect(0, 0, 300, 225);
      ctx.save();
      ctx.translate(0, 12);
      phyllotaxis(ctx, angle, {width:300, progress, detail:true, scale:true});
      ctx.restore();
    }
    function transition(draw, duration) {
      const start = performance.now();
      function tick(now) {
        if (!art.isConnected) return;
        const t = Math.min(1, (now - start) / duration);
        draw(t);
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    function update(animate) {
      cancelAnimationFrame(frame);
      const from = leafAngle;
      leafAngle = input.valueAsNumber;
      input.style.setProperty("--progress", (leafAngle - input.min) / (input.max - input.min) * 100 + "%");
      art.querySelector("output").textContent = leafAngle + "°";
      if (animate && !reducedMotion.matches) {
        transition(t => paint(from + (leafAngle - from) * t*t*(3 - 2*t)), 380);
      } else paint(leafAngle);
    }
    input.oninput = () => update(false);
    for (const button of art.querySelectorAll("button")) {
      button.onclick = () => {
        input.value = button.value;
        update(true);
      };
    }
    update(false);
    if (!illustrated && !reducedMotion.matches) transition(t => paint(leafAngle, .22 + .78*t), 1050);
    illustrated = true;
  }

  function renderGrid() {
    const topic = $("#topic").value;
    const normalize = text => text.toLowerCase().replace(/为什么|怎么|如何|[，。、？?]/g, "");
    const terms = normalize($("#search").value).trim().split(/\s+/);
    const list = catalog.filter(c => {
      if (!inSubject(c) || (topic && topic !== c.topic) || (status !== "all" && statusOf(c) !== status)) return false;
      const text = normalize([c.subject, c.topic, c.title, c.keywords, c.essence, c.explain, c.flowerExplain].join(" "));
      return terms.every(word => text.includes(word));
    });
    const featured = !topic && !$("#search").value && status === "all" && subject === "全部";
    $("#grid").innerHTML = list.map(function (c) {
      if (featured && c.id === "phyllotaxis") return feature(c);
      return '<a class="card" href="#' + c.id + '" data-id="' + c.id + '" style="--accent:' + c.accent + '">' +
        '<div class="art"></div>' +
        badge(c) +
        category(c) +
        "<h2>" + esc(c.title) + "</h2>" +
        '<p class="essence">' + esc(c.essence) + "</p></a>";
    }).join("");
    document.querySelectorAll("#grid .art").forEach((art, i) => forms[list[i].form](art, list[i]));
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
    closeModel?.();
    closeModel = null;
    $("#detail-view").replaceChildren();
  }

  function renderDetail(card) {
    clearDetail();
    $("#list-view").hidden = true;
    $(".lookup").hidden = true;
    document.title = card.title + " · 知美学习";
    $(".back").textContent = "返回目录";
    var view = $("#detail-view");
    view.hidden = false;
    view.innerHTML =
      '<article class="detail" style="--accent:' + card.accent + '">' +
      '<div class="lead"><div>' + category(card) +
      "<h2>" + esc(card.title) + "</h2>" +
      '<p class="essence">' + esc(card.prompt || card.essence) + '</p></div><div class="readout"></div></div>' +
      '<figure class="art"></figure>' +
      '<div class="reading"><section class="block"><h3>' + esc(card.heading || "讲解") + '</h3><p>' + esc(card.explain) + "</p>" +
      '<details class="sources"><summary>查阅出处</summary>' +
      card.sources.map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`).join("") +
      '</details></section>' +
      '<section class="block related"><h3>接着问</h3>' +
      card.related.map(id => `<a href="#${id}">${esc(byId.get(id).title)}</a>`).join("") + "</section>" +
      '<section class="block"><h3>想一想</h3><p>' + esc(card.question) + "</p>" +
      '<button class="reveal">查看答案</button>' +
      '<p class="answer" hidden>' + esc(card.answer) + "</p></section>" +
      (card.aesthetic ? '<section class="block"><h3>读图提示</h3><p>' + esc(card.aesthetic) + "</p></section>" : "") +
      '<section class="block practice"><h3>间隔复习</h3>' +
      "<p>连续标记已掌握，依次在 " + INTERVALS.join("、") + " 天后复习。还需复习的问题会立即加入复习列表。</p>" +
      '<div class="mark">' +
      '<button class="known-btn">已掌握</button><button class="review-btn">还需复习</button>' +
      '</div><p class="mark-note" role="status"></p></section></div></article>';
    forms[card.form](view.querySelector(".art"), card, true);
    window.scrollTo(0, 0);

    view.querySelector(".reveal").onclick = function () {
      view.querySelector(".answer").hidden = false;
      this.hidden = true;
    };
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
      if (!e.target.matches("button")) return;
      const mark = e.target.matches(".known-btn") ? "known" : "review";
      const previous = state[card.id];
      const step = mark === "known" && previous?.mark === "known"
        ? Math.min(previous.step + 1, INTERVALS.length - 1) : 0;
      state[card.id] = {mark, step, due: Date.now() + INTERVALS[step] * DAY};
      save();
      updateMark();
    };
  }

  function navigate() {
    const card = byId.get(location.hash.slice(1));
    if (card) {
      if (!$("#list-view").hidden) listY = scrollY;
      renderDetail(card);
    } else {
      clearDetail();
      document.title = homeTitle;
      $(".back").textContent = "问题目录";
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
  history.scrollRestoration = "manual";
  window.addEventListener("hashchange", navigate);
  renderFilters();
  navigate();
})();
