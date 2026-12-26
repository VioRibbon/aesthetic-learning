function foldScene() {
  const pieces = document.querySelectorAll(".art, .cut");
  return Promise.all([...pieces].map(piece => piece.animate(
    {transform:piece.matches(".art") ? "perspective(1000px) rotateX(-78deg) scale(.86)" : "rotateX(-2deg)", opacity:0}, {duration:200, easing:"ease-in", fill:"forwards"}
  ).finished));
}

function placeBook(view, lastBook, still) {
  const book = view.querySelector(".paperbook");
  book.insertAdjacentHTML("afterbegin", '<div class="sheet"></div><div class="sheet"></div>');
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
  const count = 28, width = book.offsetWidth, size = width / 2 / count;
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
      strip.style.backgroundColor = `hsl(44 72% ${95 - lift * (13 + 7 * dx)}%)`;
      x += size * dx;
      z += size * dz;
    });
    shade.style.opacity = lift * .37;
    shade.style.setProperty("--edge", width / 2 + side * x * .7 + "px");
    requestAnimationFrame(frame);
  }
  frame(start);
}
