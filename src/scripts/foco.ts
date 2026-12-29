// Mueve la luz sobre los nombres del muro. En pantallas táctiles la luz baja con el scroll.
const muro = document.querySelector<HTMLElement>('[data-foco]')!;

const alumbrar = (x: number, y: number) => {
  const caja = muro.getBoundingClientRect();
  muro.style.setProperty('--x', `${x - caja.left}px`);
  muro.style.setProperty('--y', `${y - caja.top}px`);
};

if (matchMedia('(hover: hover)').matches) {
  muro.addEventListener('pointermove', (e) => alumbrar(e.clientX, e.clientY));
} else {
  let activo = false;
  new IntersectionObserver(([entrada]) => (activo = entrada.isIntersecting)).observe(muro);
  addEventListener('scroll', () => activo && alumbrar(innerWidth / 2, innerHeight * 0.45), { passive: true });
}
