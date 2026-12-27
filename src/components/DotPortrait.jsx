import { useEffect, useRef } from 'react';
import { portrait } from '../data.js';

const SIZE = 420;

export default function DotPortrait() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    const img = new Image();
    let frame;

    img.onload = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.drawImage(img, 0, 0, SIZE, SIZE);
      const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
      const dots = [];
      for (let j = 2; j < SIZE; j += 4) {
        for (let i = 2; i < SIZE; i += 4) {
          const k = (j * SIZE + i) * 4;
          if (data[k + 3] < 128) continue;
          let [r, g, b] = [data[k], data[k + 1], data[k + 2]];
          if (r + g + b < 210) { r += 55; g += 75; b += 65; } // lift dark hair off the dark page
          dots.push({ tx: i, ty: j, x: Math.random() * SIZE, y: Math.random() * SIZE, vx: 0, vy: 0,
            color: `rgb(${r},${g},${b})`, delay: (SIZE - j) * 2.5 + Math.random() * 400 });
        }
      }
      let start = null;
      const draw = (t) => {
        start ??= t;
        ctx.clearRect(0, 0, SIZE, SIZE);
        for (const p of dots) {
          if (still) { p.x = p.tx; p.y = p.ty; }
          else if (t - start > p.delay) {
            const dx = p.x - mouse.x, dy = p.y - mouse.y, q = Math.hypot(dx, dy);
            if (q < 45 && q > 0) { p.vx += (dx / q) * 2; p.vy += (dy / q) * 2; }
            p.vx = (p.vx + (p.tx - p.x) * 0.04) * 0.82;
            p.vy = (p.vy + (p.ty - p.y) * 0.04) * 0.82;
            p.x += p.vx; p.y += p.vy;
          }
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2);
        }
        if (!still) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    img.src = portrait;

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) * SIZE) / r.width;
      mouse.y = ((e.clientY - r.top) * SIZE) / r.height;
    };
    const leave = () => { mouse.x = mouse.y = -999; };
    const ends = ['pointerleave', 'pointerup', 'pointercancel'];
    canvas.addEventListener('pointermove', move);
    ends.forEach((n) => canvas.addEventListener(n, leave));

    return () => {
      img.onload = null;
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', move);
      ends.forEach((n) => canvas.removeEventListener(n, leave));
    };
  }, []);

  return <canvas id="face" ref={ref} width={SIZE} height={SIZE} role="img" aria-label="Illustrated portrait of Shreya Nair made of dots" />;
}
