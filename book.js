function openBook(cover, rect, view) {
  const jacket = cover.cloneNode(true);
  jacket.classList.add("opening");
  jacket.inert = true;
  const page = view.querySelector("article");
  page.getAnimations().forEach(animation => animation.finish());
  const box = page.getBoundingClientRect();
  const width = box.width / (getComputedStyle(view).getPropertyValue("--spread") === "1" ? 2 : 1);
  const x = box.right - width;
  jacket.style.cssText += `;left:${x}px;top:${box.y}px;width:${width}px;height:${box.height}px`;
  document.body.append(jacket);
  page.animate([{opacity:0},{opacity:1}],{duration:330,delay:260,fill:"backwards"});
  const timing = {duration:1040,easing:"ease-in-out"};
  jacket.querySelector(".jacket").animate([{opacity:1,offset:.64},{opacity:0,offset:.641},{opacity:0}],timing);
  jacket.animate([
    {transform:`translate(${rect.x-x}px,${rect.y-box.y-(box.height-rect.height)/2}px) scale(${rect.width/width},${rect.height/box.height})`},
    {transform:"perspective(3500px) rotateY(-8deg)",offset:.37},
    {transform:"perspective(3500px) rotateY(-90deg)",offset:.64},
    {transform:"perspective(3500px) rotateY(-159deg)",opacity:1,offset:.88},
    {transform:"perspective(3500px) rotateY(-179deg)",opacity:0}
  ],timing).onfinish = () => jacket.remove();
}

// 每条窄纸片从上一片的外缘接起，沿书脊转动。纸面内容跟着弧度走。
function turnPage(oldPage, view) {
  const page = view.querySelector("article");
  const {left, top, width, height} = page.getBoundingClientRect();
  const spread = getComputedStyle(view).getPropertyValue("--spread") === "1";
  const forward = view.dataset.turn === "forward";
  const side = spread ? -1 : 1;
  const incoming = spread === forward;
  const spine = spread ? width / 2 : 0;
  const layer = document.createElement("div");
  layer.className = "flip";
  layer.inert = true;
  layer.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px;perspective:${width * 2.7}px`;
  const paper = (incoming ? page : oldPage).cloneNode(true);
  paper.querySelectorAll(".experiment,.theatre,[hidden]").forEach(el => el.remove());
  paper.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
  paper.style.width = width + "px";
  const shade = document.createElement("div");
  shade.className = "shade";
  layer.append(oldPage, shade);
  const count = 24, size = (width - spine) / count;
  const strips = Array.from({length:count}, (_, i) => {
    const strip = document.createElement("div");
    strip.className = "strip";
    strip.style.cssText = `width:${size + .65}px;left:${spine - (spread ? size + .65 : 0)}px;transform-origin:${spread ? "right" : "left"}`;
    const ink = paper.cloneNode(true);
    ink.style.left = -(spine + side * i * size - (spread ? size + .65 : 0)) + "px";
    strip.append(ink);
    layer.append(strip);
    return strip;
  });
  document.body.append(layer);
  const start = performance.now();
  function frame(now) {
    if (!layer.isConnected) return;
    const t = Math.max(0, (now - start - 210) / 850);
    if (t >= 1) return layer.remove();
    if (t > 0) {
      oldPage.style.clipPath = spread && forward ? "inset(0 50% 0 0)" : "inset(0 100% 0 0)";
    }
    const p = (1 - Math.cos(Math.PI * (incoming ? 1 - t : t))) / 2;
    const lift = Math.sin(p * Math.PI);
    let x = 0, z = 0;
    strips.forEach((strip, i) => {
      const u = (i + .5) / count;
      const a = Math.PI * p + (incoming ? -1 : 1) * lift * (u * u * 1.22 - .38);
      const dx = Math.cos(a), dz = Math.sin(a);
      strip.style.visibility = t > 0 ? "visible" : "hidden";
      strip.firstChild.style.opacity = dx > 0 ? 1 : .07;
      strip.style.zIndex = Math.round(z) + 1;
      strip.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${-side * a}rad)`;
      strip.style.setProperty("--dim", lift * (.05 + .24 * Math.max(0, dz - .6 * dx)));
      x += side * size * dx;
      z += size * dz;
    });
    shade.style.opacity = lift * .3;
    shade.style.setProperty("--edge", spine + x * .75 + "px");
    requestAnimationFrame(frame);
  }
  frame(start);
}
