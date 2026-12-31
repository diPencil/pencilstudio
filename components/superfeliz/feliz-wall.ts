const modelPhotos = [
  "feliztech",
  "felizgen",
  "superfeliz-autonomuous",
  "felizoper",
];
const projectPhotos = [
  "creative-systems",
  "launch-faster",
  "pencil-expertise",
  "build-a-brand",
  "build-with-superfeliz",
];

export async function createWall(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
) {
  const ctx = canvas.getContext("2d");
  const flat = document.createElement("canvas");
  const brush = flat.getContext("2d");
  if (!ctx || !brush) throw new Error("Canvas unavailable");
  const loaded = await Promise.all(
    [...modelPhotos, ...projectPhotos].map(async (name) => {
      const image = new Image();
      image.src = "/meet-feliz/" + name + ".jpg";
      try {
        await image.decode();
        return image;
      } catch {
        return null;
      }
    }),
  );
  if (signal.aborted) return;
  const models = loaded
    .slice(0, modelPhotos.length)
    .filter((image) => image !== null);
  const projects = loaded
    .slice(modelPhotos.length)
    .filter((image) => image !== null);
  if (!models.length || !projects.length) throw new Error("Photos unavailable");
  const offsets = [0.15, 0.55, 0.35],
    speed = [0, 0, 0];
  let width = 0,
    height = 0,
    step = 0,
    pitch = 0,
    gap = 0;
  let lane = -1,
    lastX = 0,
    lastTime = 0,
    frame = 0,
    active = false;
  const strips: { x: number; source: number; span: number; scale: number }[] =
    [];
  // Keep drag and autoplay on the same cycle, including reverse crossings.
  function moveRow(row: number, pixels: number) {
    const cycle = row === 1 ? models.length : projects.length;
    const next = (offsets[row] + pixels / step) % cycle;
    offsets[row] = next < 0 ? next + cycle : next;
  }
  function paint() {
    if (!width || !height) return;
    brush!.fillStyle = "#f7f5f1";
    brush!.fillRect(0, 0, width, height);
    const w = step - gap,
      h = pitch - gap;
    offsets.forEach((offset, i) => {
      const images = i === 1 ? models : projects;
      const y = (height - h) / 2 + (i - 1) * pitch;
      const reach = (width + w) / (2 * step);
      const start = Math.floor(offset - reach);
      const end = Math.ceil(offset + reach);
      for (let j = start; j <= end; j++) {
        const x = (width - w) / 2 + (j - offset) * step;
        const index = (j + (i === 1 ? 1 : i)) % images.length;
        const image = images[(index + images.length) % images.length];
        brush!.save();
        brush!.beginPath();
        brush!.roundRect(x, y, w, h, 8);
        brush!.clip();
        const full = (h * image.width) / image.height;
        brush!.drawImage(image, x + (w - full) / 2, y, full, h);
        brush!.restore();
      }
    });
    // Sample narrow vertical strips of the moving wall to bend the seams
    // and magnify the outer cards without changing their center proportions.
    const mid = canvas.height / 2;
    for (const strip of strips) {
      const half = mid / strip.scale;
      ctx!.drawImage(
        flat,
        strip.source,
        mid - half,
        strip.span,
        half * 2,
        strip.x,
        0,
        strip.span,
        canvas.height,
      );
    }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const mobile = width < 810;
    gap = mobile ? 10 : 16;
    step = (mobile ? 168 : 312) + gap;
    pitch = (mobile ? 240 : 388) + gap;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = flat.width = Math.round(width * ratio);
    canvas.height = flat.height = Math.round(height * ratio);
    brush!.setTransform(ratio, 0, 0, ratio, 0, 0);
    strips.length = 0;
    const center = canvas.width / 2;
    for (let x = 0; x < canvas.width; x++) {
      const dx = x + 0.5 - center;
      const t = dx / Math.max(300 * ratio, center);
      const u = Math.max(0, (Math.abs(t) - 0.72) / 0.38);
      const edge = u * u * (3 - 2 * u);
      const depth = 1 + 0.18 * edge ** 2;
      const scale = (1 + 0.36 * t * t) * depth * (1 + 0.24 * edge ** 2);
      // Keep horizontal sampling monotonic even at the outermost pixels.
      // A minimum slope of 0.8 limits a 16px gutter to 20px after bending.
      const source = center + dx * (1 - 0.04 * t ** 4);
      strips.push({ x, source: source - 0.5, span: 1, scale });
    }
    paint();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  function tick(now: number) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    speed.forEach((v, i) => {
      if (i === lane) return;
      const target = i === 1 ? 16 : -16;
      speed[i] = target + (v - target) * Math.exp(-2.5 * dt);
      moveRow(i, speed[i] * dt);
    });
    paint();
    frame = requestAnimationFrame(tick);
  }
  let lastMoveTime = 0;
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      const scale =
        strips[Math.floor((e.offsetX / width) * strips.length)]?.scale ?? 1;
      lane = Math.min(
        2,
        Math.max(0, Math.floor((e.offsetY - height / 2) / scale / pitch + 1.5)),
      );
      lastX = e.clientX;
      lastMoveTime = e.timeStamp;
      speed[lane] = 0;
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (lane < 0 || !canvas.hasPointerCapture(e.pointerId)) return;
      const delta = lastX - e.clientX;
      moveRow(lane, delta);
      const elapsed = Math.max(8, e.timeStamp - lastMoveTime);
      speed[lane] = Math.min(850, Math.max(-850, (delta * 1000) / elapsed));
      lastMoveTime = e.timeStamp;
      lastX = e.clientX;
      paint();
    },
    { signal },
  );
  canvas.addEventListener(
    "lostpointercapture",
    (e) => {
      if (lane >= 0 && (!active || e.timeStamp - lastMoveTime > 90)) {
        speed[lane] = 0;
      }
      lane = -1;
    },
    { signal },
  );
  signal.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
    { once: true },
  );
  return (run: boolean) => {
    if (run === active) return;
    active = run;
    if (run) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    } else cancelAnimationFrame(frame);
  };
}
