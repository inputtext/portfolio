import { useRef, useEffect } from "react";

// One sample per cell, independent of the device pixel ratio.
export default function Matrix({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      pitch = 5,
      frame = 0,
      last = -100,
      t = 0,
      offset = scrollY,
      field: ImageData,
      noise: Float32Array;
    const cursor = { x: 0, y: 0, energy: 0 },
      waves: { x: number; y: number; start: number }[] = [];
    // Crossfade neighboring cells as a continuous field drifts through the grid.
    // Keep the grid itself fixed so the square edges stay crisp.
    function sample(x: number, y: number) {
      const ix = Math.floor(x),
        iy = Math.floor(y);
      const u = x - ix,
        v = y - iy;
      const x0 = (ix + w) % w,
        x1 = (x0 + 1) % w;
      const y0 = (iy + h) % h,
        y1 = (y0 + 1) % h;
      const a = noise[y0 * w + x0] * (1 - u) + noise[y0 * w + x1] * u;
      const b = noise[y1 * w + x0] * (1 - u) + noise[y1 * w + x1] * u;
      return a * (1 - v) + b * v;
    }
    function draw(now: number) {
      const data = field.data;
      const scroll = offset * 0.12;
      const center = w / 2,
        safe = Math.min(center, 477 / pitch);
      const cols = new Float32Array(w);
      for (let x = 0; x < w; x++)
        cols[x] =
          Math.sin(x * 0.043 + t * 0.5) * 0.14 +
          Math.sin(x * 0.014 - t * 0.31) * 0.15;
      for (let y = 0; y < h; y++) {
        const py = y * pitch;
        const drift = Math.sin(y * 0.052 + scroll * 0.04 - t * 0.38);
        const sway = 1.65 * Math.sin(y * 0.033 + t * 0.45) + 0.7 * drift;
        const rise = (t * 1.18 + scroll * 0.018) % h;
        for (let x = 0; x < w; x++) {
          const i = y * w + x,
            px = x * pitch,
            moving = sample(x + sway, y + rise + cols[x] * 4);
          const n = noise[i] * 0.32 + moving * 0.68;
          const edge = Math.max(
            0,
            1 -
              (center - Math.abs(x - center)) /
                (center - safe + safe * (pitch === 4 ? 0.55 : 0.31)),
          );
          const dist = y / h - 0.5 + cols[x] + 0.15 * drift;
          const strength = 1 / (1 + dist * dist * 19);
          let alpha = (0.026 + edge * 0.61) * (0.18 + 0.82 * strength) * n * n;
          if (cursor.energy > 0.01) {
            const d2 = (px - cursor.x) ** 2 + (py - cursor.y) ** 2;
            if (d2 < 22500) {
              const pull = cursor.energy * (1 - d2 / 22500) ** 2;
              const neighbor =
                i + Math.sign(px - cursor.x) + w * Math.sign(py - cursor.y);
              const moved = n + ((noise[neighbor] ?? n) - n) * pull;
              alpha += pull * (0.03 + 0.42 * moved * moved);
            }
          }
          for (const wave of waves) {
            const age = (now - wave.start) / 1250;
            const r = Math.sqrt((px - wave.x) ** 2 + (py - wave.y) ** 2);
            const delta = Math.abs(r - age * 295);
            if (delta < 27) alpha += (1 - age) * (1 - delta / 27) * n * 0.5;
          }
          const j = i * 4;
          data[j] = 124 + 55 * strength;
          data[j + 1] = 73 + 62 * strength;
          data[j + 2] = 248;
          data[j + 3] = Math.min(200, alpha * 255);
        }
      }
      ctx!.putImageData(field, 0, 0);
    }
    function resize() {
      pitch =
        innerWidth < 700
          ? 4
          : Math.max(
              5,
              Math.ceil(Math.sqrt((innerWidth * innerHeight) / 90000)),
            );
      w = canvas.width = Math.ceil(innerWidth / pitch);
      h = canvas.height = Math.ceil(innerHeight / pitch);
      canvas.style.width = w * pitch + "px";
      canvas.style.height = h * pitch + "px";
      canvas.style.setProperty("--pitch", pitch + "px");
      field = ctx!.createImageData(w, h);
      if (noise?.length !== w * h)
        noise = Float32Array.from({ length: w * h }, () => Math.random());
      draw(performance.now());
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 40) return;
      t += Math.min(80, now - last) / 1000;
      last = now;
      offset += (scrollY - offset) * 0.1;
      cursor.energy *= 0.92;
      while (waves.length && now - waves[0].start > 1250) waves.shift();
      draw(now);
    }
    function move(e: PointerEvent) {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      cursor.energy = 1;
    }
    function tap(e: PointerEvent) {
      move(e);
      if (waves.length >= 3) waves.shift();
      waves.push({ ...cursor, start: performance.now() });
    }
    resize();
    window.addEventListener("resize", resize);
    if (!paused) {
      frame = requestAnimationFrame(tick);
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", tap, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
    };
  }, [paused]);
  return <canvas ref={ref} className="matrix" aria-hidden="true" />;
}
