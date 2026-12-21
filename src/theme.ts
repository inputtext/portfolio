// Render a short staggered wave at one sample per 4–6 CSS pixels.
// Only change the underlying palette while the screen is fully covered.
let finish: (() => void) | undefined;

export function pixelWipe(apply: () => void, animate: boolean) {
  finish?.();
  if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return apply();
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return apply();
  canvas.className = "pixel-wipe";
  canvas.setAttribute("aria-hidden", "true");
  const pitch = Math.max(
    4,
    Math.ceil(Math.sqrt((innerWidth * innerHeight) / 110000)),
  );
  const w = (canvas.width = Math.ceil(innerWidth / pitch));
  const h = (canvas.height = Math.ceil(innerHeight / pitch));
  const image = ctx.createImageData(w, h);
  const pixels = image.data;
  const times = new Float32Array(w * h);
  const radius = Math.hypot(w, h) / 2;
  for (let i = 0; i < times.length; i++) {
    const x = (i % w) - w / 2,
      y = Math.floor(i / w) - h / 2;
    times[i] =
      (0.71 * Math.hypot(x, y)) / radius +
      0.19 * Math.random() +
      0.04 * (1 + Math.sin(x * 0.17 + y * 0.08));
  }
  document.body.append(canvas);
  const start = performance.now();
  let changed = false,
    frame = 0;
  function commit() {
    if (!changed) {
      changed = true;
      apply();
    }
  }
  function cleanup() {
    cancelAnimationFrame(frame);
    commit();
    canvas.remove();
    finish = undefined;
    document.removeEventListener("visibilitychange", cleanup);
  }
  finish = cleanup;
  document.addEventListener("visibilitychange", cleanup);
  function paint(now: number) {
    const t = (now - start) / 820;
    if (t >= 1) return cleanup();
    if (t >= 0.5) commit();
    for (let i = 0; i < times.length; i++) {
      const delta = 2 * t - times[i];
      const j = i * 4;
      const lit = delta >= 0 && delta < 1;
      const rim = Math.max(0, 1 - Math.min(delta, 1 - delta) * 11);
      const value = lit ? rim * (35 + ((i * 7919) % 95)) : 0;
      pixels[j] = pixels[j + 1] = pixels[j + 2] = value;
      pixels[j + 3] = lit ? 255 : 0;
    }
    ctx!.putImageData(image, 0, 0);
    frame = requestAnimationFrame(paint);
  }
  frame = requestAnimationFrame(paint);
}
