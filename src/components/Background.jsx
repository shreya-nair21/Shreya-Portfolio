import { useEffect, useRef } from 'react';

export default function Background() {
  const canvasRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = canvasRef.current, x = c.getContext('2d');
    const m = { x: -999, y: -999 };
    let W, H, dots, frame;

    const line = (a, b, max, alpha) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      x.strokeStyle = `rgba(124,242,148,${alpha * (1 - d / max)})`;
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
    };
    const draw = () => {
      x.clearRect(0, 0, W, H);
      const g = x.createRadialGradient(m.x, m.y, 0, m.x, m.y, 320);
      g.addColorStop(0, 'rgba(124,242,148,.12)'); g.addColorStop(1, 'transparent');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      dots.forEach((p, i) => {
        if (!still) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; }
        x.fillStyle = 'rgba(124,242,148,.6)';
        x.beginPath(); x.arc(p.x, p.y, 1.6, 0, 7); x.fill();
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120, 0.2);
        line(p, m, 180, 0.6);
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
      dots = Array.from({ length: Math.min(110, (W * H / 12000) | 0) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 }));
      if (still) draw();
    };
    const move = (e) => { m.x = e.clientX; m.y = e.clientY; };
    const scroll = () => {
      barRef.current.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
    };

    size();
    if (!still) { draw(); addEventListener('pointermove', move); }
    addEventListener('resize', size);
    addEventListener('scroll', scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('resize', size);
      removeEventListener('scroll', scroll);
    };
  }, []);

  return (
    <>
      <canvas id="bg" ref={canvasRef} aria-hidden="true" />
      <div id="bar" ref={barRef} />
    </>
  );
}
