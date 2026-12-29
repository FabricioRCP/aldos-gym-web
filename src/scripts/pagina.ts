// Comportamientos compartidos: marcar lo que ya entró en pantalla y reproducir solo los videos visibles.
import { conMovimiento } from './avance.ts';

const alEntrar = new IntersectionObserver(
  (entradas) =>
    entradas.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visto');
      alEntrar.unobserve(target);
    }),
  { threshold: 0.25 },
);
document.querySelectorAll('[data-al-entrar]').forEach((e) => alEntrar.observe(e));

const videos = new IntersectionObserver((entradas) =>
  entradas.forEach(({ isIntersecting, target }) => {
    const video = target as HTMLVideoElement;
    // Sin movimiento se muestra solo el primer cuadro.
    if (!conMovimiento) video.preload = 'metadata';
    else if (isIntersecting) video.play().catch(() => {});
    else video.pause();
  }),
);
document.querySelectorAll('video[data-clip]').forEach((v) => videos.observe(v));
