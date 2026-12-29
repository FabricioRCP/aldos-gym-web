// Entrada caminando: dibuja en un <canvas> el cuadro del recorrido que corresponde al scroll.
import { conMovimiento, limitar, seguirScroll, suave, tramo } from './avance.ts';

const seccion = document.querySelector<HTMLElement>('[data-entrada]')!;
const lienzo = seccion.querySelector('canvas')!;
const portada = seccion.querySelector<HTMLElement>('[data-portada]')!;
const colgante = seccion.querySelector<HTMLElement>('[data-colgante]')!;
const pasos = [...seccion.querySelectorAll<HTMLElement>('[data-paso]')];
const total = Number(seccion.dataset.cuadros);
const ahorraDatos = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

/** Cada paso aparece y se va dentro de su tramo del recorrido. */
const TRAMOS = [
  [0.2, 0.42],
  [0.45, 0.68],
  [0.71, 0.94],
];

if (conMovimiento) {
  const pintarCuadro = ahorraDatos ? undefined : prepararRecorrido();

  seguirScroll(seccion, (avance) => {
    // El titular pasa por encima de la cámara, como las vigas.
    const salida = tramo(avance, 0.02, 0.2);
    portada.style.transform = `translateY(${salida * -22}vh) scale(${1 + salida * 0.35})`;
    portada.style.opacity = String(1 - tramo(avance, 0.08, 0.18));
    portada.style.visibility = salida === 1 ? 'hidden' : 'visible';
    colgante.style.translate = `0 ${suave(tramo(avance, 0.05, 0.22)) * -130}%`;

    pasos.forEach((paso, i) => {
      const [desde, hasta] = TRAMOS[i];
      const entra = suave(tramo(avance, desde, desde + 0.05));
      const sale = suave(tramo(avance, hasta - 0.05, hasta));
      paso.style.setProperty('--ver', String(entra - sale));
      paso.style.setProperty('--lado', sale > 0 ? '-1' : '1');
    });

    pintarCuadro?.(limitar(avance / 0.97) * (total - 1));
  });
}

function prepararRecorrido() {
  const vertical = matchMedia('(max-aspect-ratio: 4/5)').matches;
  const carpeta = vertical ? '/recorrido/alto' : '/recorrido/ancho';
  const [ancho, alto] = vertical ? [720, 1280] : [1600, 900];
  const lapiz = lienzo.getContext('2d', { alpha: false })!;
  const archivos: (Blob | undefined)[] = [];
  const mapas = new Map<number, ImageBitmap | 'cargando'>();
  let ultimo = -1;

  lienzo.width = ancho;
  lienzo.height = alto;
  lienzo.style.objectFit = 'cover';

  // Primero uno de cada ocho cuadros, luego los intermedios: el recorrido se puede usar desde el primer segundo.
  const orden = [8, 4, 2, 1].flatMap((salto, i) =>
    Array.from({ length: total }, (_, n) => n).filter((n) => n % salto === 0 && (i === 0 || n % (salto * 2) !== 0)),
  );
  const cola = orden.values();
  const descargar = async () => {
    for (const n of cola) {
      const respuesta = await fetch(`${carpeta}/${String(n).padStart(2, '0')}.avif`).catch(() => undefined);
      if (respuesta?.ok) archivos[n] = await respuesta.blob();
    }
  };
  const empezar = () => Promise.all([descargar(), descargar(), descargar(), descargar()]);
  if (document.readyState === 'complete') empezar();
  else addEventListener('load', empezar, { once: true });

  const decodificar = (n: number) => {
    const archivo = archivos[n];
    if (!archivo || mapas.has(n)) return;
    mapas.set(n, 'cargando');
    createImageBitmap(archivo).then(
      (mapa) => mapas.set(n, mapa),
      () => {
        archivos[n] = undefined;
        mapas.delete(n);
      },
    );
  };

  /** Cuadro ya decodificado más cercano al pedido. */
  const cercano = (n: number) => {
    let mejor = -1;
    for (const [k, mapa] of mapas) {
      if (mapa !== 'cargando' && (mejor < 0 || Math.abs(k - n) < Math.abs(mejor - n))) mejor = k;
    }
    return mejor;
  };

  return (posicion: number) => {
    const n = Math.round(posicion);

    // Solo se guardan decodificados los cuadros vecinos: los 78 a la vez ocuparían cientos de megas de memoria.
    for (const [k, mapa] of mapas) {
      if (Math.abs(k - n) > 12 && mapa !== 'cargando') {
        mapa.close();
        mapas.delete(k);
      }
    }
    for (let d = 0; d <= 8; d++) {
      decodificar(n + d);
      decodificar(n - d);
    }

    // En el primer cuadro manda la foto fija, que tiene mucha más resolución.
    lienzo.classList.toggle('listo', posicion > 0.6 && ultimo >= 0);
    const elegido = cercano(n);
    if (elegido < 0 || elegido === ultimo) return;
    lapiz.drawImage(mapas.get(elegido) as ImageBitmap, 0, 0, ancho, alto);
    ultimo = elegido;
  };
}
