// A 3D viewport: drag to orbit, scroll to zoom. It draws the boxes `scene` gives for the current time, so a scene
// can move (idle motion, a mouth that talks). The view is the app's (`view`, `onView`), so buttons can set it.
import { useEffect, useRef } from 'react';
import { project, type Box, type View } from './boxes3d';
import './viewport.css';

export function Viewport3D({ scene, view, onView, label, still = false }: { scene: (seconds: number) => Box[]; view: View; onView: (view: View) => void; label: string; /** Draw once per change, not continuously. */ still?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null), latest = useRef({ scene, view });
  latest.current = { scene, view };
  useEffect(() => {
    const el = canvas.current!, context = el.getContext('2d')!;
    let frame = 0, stopped = false;
    const draw = (ms: number) => {
      const box = el.getBoundingClientRect(), ratio = window.devicePixelRatio || 1;
      if (el.width !== Math.round(box.width * ratio) || el.height !== Math.round(box.height * ratio)) { el.width = Math.round(box.width * ratio); el.height = Math.round(box.height * ratio); }
      context.clearRect(0, 0, el.width, el.height);
      for (const face of project(latest.current.scene(ms / 1000), latest.current.view, el.width, el.height)) {
        context.beginPath(); face.points.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y))); context.closePath();
        context.fillStyle = face.fill; context.strokeStyle = face.fill; context.lineWidth = 1; context.fill(); context.stroke();   // the stroke closes hairline gaps between faces
      }
      if (!stopped && !still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const resized = new ResizeObserver(() => { if (still) frame = requestAnimationFrame(draw); });
    resized.observe(el);
    return () => { stopped = true; cancelAnimationFrame(frame); resized.disconnect(); };
  }, [still, still ? view : null, still ? scene : null]);
  const drag = (down: React.PointerEvent<HTMLCanvasElement>) => {
    const el = down.currentTarget, start = { x: down.clientX, y: down.clientY, ...latest.current.view };
    el.setPointerCapture(down.pointerId);
    const move = (e: PointerEvent) => onView({ ...latest.current.view, yaw: start.yaw + (e.clientX - start.x) * 0.01, pitch: Math.max(-1.2, Math.min(1.2, start.pitch + (e.clientY - start.y) * 0.01)) });
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };
  const keys = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key];
    if (step) { e.preventDefault(); onView({ ...view, yaw: view.yaw + step[0], pitch: Math.max(-1.2, Math.min(1.2, view.pitch + step[1])) }); }
    if (e.key === '+' || e.key === '=' || e.key === '-') { e.preventDefault(); onView({ ...view, zoom: Math.max(0.5, Math.min(3, view.zoom * (e.key === '-' ? 0.9 : 1.1))) }); }
  };
  return <canvas ref={canvas} className="nk-viewport" role="img" tabIndex={0} aria-label={`${label}. Drag or use the arrow keys to turn it, scroll or press plus and minus to zoom.`}
    onPointerDown={drag} onKeyDown={keys} onWheel={e => onView({ ...view, zoom: Math.max(0.5, Math.min(3, view.zoom * (e.deltaY > 0 ? 0.94 : 1.06))) })} />;
}
