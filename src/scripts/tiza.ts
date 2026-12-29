// Polvo de magnesia: sale del cursor al moverse y en nube al tocar o hacer clic, como cuando uno se palmea las manos.
import { conMovimiento } from './avance.ts';

interface Mota {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radio: number;
  vida: number;
}

const MAXIMO = 420;
const seccion = document.querySelector<HTMLElement>('[data-tiza]');

if (seccion && conMovimiento) {
  const lienzo = seccion.querySelector('canvas')!;
  const lapiz = lienzo.getContext('2d')!;
  const motas: Mota[] = [];
  let cuadro = 0;
  let previo: { x: number; y: number } | undefined;

  const ajustar = () => {
    lienzo.width = lienzo.clientWidth;
    lienzo.height = lienzo.clientHeight;
  };
  new ResizeObserver(ajustar).observe(lienzo);

  const soltar = (x: number, y: number, cantidad: number, fuerza: number) => {
    for (let i = 0; i < cantidad && motas.length < MAXIMO; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const empuje = Math.random() ** 2 * fuerza;
      motas.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(angulo) * empuje,
        vy: Math.sin(angulo) * empuje - 12,
        radio: 0.5 + Math.random() ** 3 * 2.6,
        vida: 1,
      });
    }
    if (!cuadro) cuadro = requestAnimationFrame(pintar);
  };

  let antes = 0;
  const pintar = (ahora: number) => {
    const dt = Math.min(0.04, (ahora - antes) / 1000);
    antes = ahora;
    lapiz.clearRect(0, 0, lienzo.width, lienzo.height);
    lapiz.fillStyle = '#fff';
    for (let i = motas.length - 1; i >= 0; i--) {
      const m = motas[i];
      m.vida -= dt * 0.55;
      if (m.vida <= 0) {
        motas.splice(i, 1);
        continue;
      }
      // El aire frena el polvo casi de inmediato; después cae despacio.
      const freno = Math.exp(-dt * 2.8);
      m.vx *= freno;
      m.vy = m.vy * freno + 34 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      lapiz.globalAlpha = m.vida * 0.75;
      lapiz.beginPath();
      lapiz.arc(m.x, m.y, m.radio, 0, 7);
      lapiz.fill();
    }
    cuadro = motas.length ? requestAnimationFrame(pintar) : 0;
  };

  const lugar = (e: PointerEvent) => {
    const caja = lienzo.getBoundingClientRect();
    return { x: e.clientX - caja.left, y: e.clientY - caja.top };
  };

  seccion.addEventListener('pointermove', (e) => {
    const p = lugar(e);
    const paso = previo ? Math.hypot(p.x - previo.x, p.y - previo.y) : 0;
    previo = p;
    soltar(p.x, p.y, Math.min(7, Math.round(paso / 7)), 60);
  });
  seccion.addEventListener('pointerdown', (e) => {
    const p = lugar(e);
    soltar(p.x, p.y, 130, 430);
  });
}
