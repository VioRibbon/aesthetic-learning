function foldScene() {
  const pieces = document.querySelectorAll(".art, .cut");
  return Promise.all([...pieces].map(piece => piece.animate(
    {transform:piece.matches(".art") ? "perspective(1000px) rotateX(-78deg) scale(.86)" : "rotateX(-2deg)", opacity:0}, {duration:200, easing:"ease-in", fill:"forwards"}
  ).finished));
}

// 从书脊向外绘制半本书。纸张向外边缘回落，翻过的页数决定两侧厚度。
function bindBook(book) {
  const style = getComputedStyle(book), position = Number(style.getPropertyValue("--position"));
  const cloth = style.getPropertyValue("--cloth");
  for (const [side, sheet] of book.querySelectorAll(".sheet").entries()) {
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 680;
    sheet.append(canvas);
    const ctx = canvas.getContext("2d");
    const depth = 24 + 20 * (side ? 1 - position : position);
    function wash(width, stops) {
      const g = ctx.createLinearGradient(0, 0, width, 0);
      for (const [x, color] of stops) g.addColorStop(x, color);
      return g;
    }
    function paint(shape, color, stroke, line = 1) {
      const path = new Path2D(shape);
      ctx.fillStyle = color;
      ctx.fill(path);
      if (stroke) {
        ctx.lineWidth = line;
        ctx.strokeStyle = stroke;
        ctx.stroke(path);
      }
    }
    const board = "M0 35 Q14 14 48 13 L700 13 Q717 13 717 32 V575 Q717 597 696 597 H66 C28 597 40 620 0 620Z";
    ctx.save();
    ctx.translate(0, 13);
    paint(board, cloth);
    paint(board, "#20110680");
    ctx.restore();
    paint(board, cloth);
    paint(board, wash(720, [[0,"#160d0a99"],[.06,"#fff8cd38"],[.1,"#13080440"],[.14,"transparent"],[1,"#fff6ce17"]]), "#56341466", 3);
    const page = "M0 98 C112 38 213 52 370 66 Q530 81 684 62 Q703 60 703 78 V548 Q703 564 687 566 C408 604 188 494 0 584Z";
    const ivory = wash(704, [[0,"#997c5c"],[.028,"#d9c5a6"],[.085,"#f8efd6"],[.22,"#fffef5"],[.69,"#fff8e6"],[.95,"#fffdf2"],[1,"#f2e3c7"]]);
    for (let y = 0; y < depth; y += 11) {
      ctx.save();
      ctx.translate(0, -y);
      paint(page, y % 22 ? "#f6e7c9" : "#ecdbb9", "#c3a579", 2.4);
      ctx.restore();
    }
    if (side) {
      paint("M465 530 L505 530 Q505 597 520 671 L495 650 L475 672Z", "#ad3424", "#762d22", 2);
      paint("M470 565 H501 L505 604 H473Z", "#701d1459");
    }
    ctx.translate(0, -depth);
    paint(page, ivory, "#c0a276", 2);
  }
}

function placeBook(view, lastBook, still) {
  const book = view.querySelector(".paperbook");
  book.insertAdjacentHTML("afterbegin", '<div class="sheet"></div><div class="sheet"></div>');
  bindBook(book);
  if (still || view.dataset.turn === "open") return;
  const box = book.getBoundingClientRect();
  if (!box.width) return;
  if (lastBook?.width) {
    const x = lastBook.left + lastBook.width / 2 - box.left - box.width / 2;
    const y = lastBook.bottom - box.bottom;
    book.parentElement.animate([
      {transform:`translate(${x}px,${y}px) scale(${lastBook.width / box.width})`},
      {transform:"none"}
    ], {duration:650, easing:"ease-in-out"});
  }

  // 相邻纸片共用一道边。外缘先抬起，书脊处稍后弯过来。
  const side = view.dataset.turn === "forward" ? 1 : -1;
  const count = 28, width = book.offsetWidth, size = width * .485 / count;
  const shade = document.createElement("div");
  shade.className = "shade";
  book.append(shade);
  const strips = Array.from({length:count}, () => {
    const strip = document.createElement("div");
    strip.className = "strip";
    strip.style.width = size + .6 + "px";
    book.append(strip);
    return strip;
  });
  const start = performance.now();
  function frame(now) {
    if (!book.isConnected) return;
    const t = Math.min(1, (now - start) / 820);
    if (t === 1) {
      shade.remove();
      strips.forEach(strip => strip.remove());
      return;
    }
    const p = (1 - Math.cos(Math.PI * t)) / 2;
    const lift = Math.sin(p * Math.PI);
    let x = 0, z = 1;
    strips.forEach((strip, i) => {
      const u = (i + .5) / count;
      const angle = Math.PI * p + lift * (u * u * 1.35 - .45);
      const dx = Math.cos(angle), dz = Math.sin(angle);
      strip.style.transform = `translate3d(${side * x}px,0,${z}px) rotateY(${side > 0 ? -angle : angle - Math.PI}rad)`;
      strip.style.backgroundColor = `hsl(43 74% ${96 - lift * (13 + 7 * dx) - 9 * (1-u)**9}%)`;
      x += size * dx;
      z += size * dz;
    });
    shade.style.opacity = lift * .37;
    shade.style.setProperty("--edge", width / 2 + side * x * .7 + "px");
    requestAnimationFrame(frame);
  }
  frame(start);
}
