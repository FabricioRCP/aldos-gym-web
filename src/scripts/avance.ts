// Avance de una sección fija: 0 cuando su borde superior toca la pantalla, 1 cuando el inferior la suelta.

export const conMovimiento = !matchMedia('(prefers-reduced-motion: reduce)').matches;

export const limitar = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/** Lleva `n` del tramo [desde, hasta] al rango 0–1. */
export const tramo = (n: number, desde: number, hasta: number) => limitar((n - desde) / (hasta - desde));

export const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Llama a `pintar(avance)` en cada cuadro mientras la sección está cerca de la pantalla.
 * El avance persigue al scroll con un poco de inercia para que el movimiento no salte con la rueda del ratón.
 */
export function seguirScroll(seccion: HTMLElement, pintar: (avance: number, dt: number) => void) {
  let actual = -1;
  let cuadro = 0;
  let antes = 0;

  const leer = () => {
    const { top, height } = seccion.getBoundingClientRect();
    return limitar(-top / Math.max(1, height - innerHeight));
  };

  const paso = (ahora: number) => {
    const dt = Math.min(0.05, (ahora - antes) / 1000 || 0.016);
    antes = ahora;
    const meta = leer();
    actual = actual < 0 ? meta : actual + (meta - actual) * (1 - Math.exp(-dt * 11));
    pintar(actual, dt);
    cuadro = requestAnimationFrame(paso);
  };

  new IntersectionObserver(
    ([entrada]) => {
      cancelAnimationFrame(cuadro);
      if (entrada.isIntersecting) {
        antes = performance.now();
        cuadro = requestAnimationFrame(paso);
      }
    },
    { rootMargin: '20% 0px' },
  ).observe(seccion);
}
