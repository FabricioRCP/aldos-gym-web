// Barra que se carga con el scroll. Cada hito hace rodar los años en el tablero, suma discos y muestra su relato.
import { conMovimiento, limitar, seguirScroll, suave, tramo } from './avance.ts';
import { mostrarHora } from './reloj.ts';

type Punto = [number, number];

const seccion = document.querySelector<HTMLElement>('[data-historia]')!;
const svg = seccion.querySelector<SVGSVGElement>('[data-barra]')!;
const pieza = (nombre: string) => svg.querySelector<SVGElement>(`[data-pieza="${nombre}"]`)!;
const barra = pieza('barra');
const discos = [...svg.querySelectorAll<SVGElement>('[data-disco]')].sort(
  (a, b) => Number(a.dataset.disco) - Number(b.dataset.disco),
);
const tablero = seccion.querySelector('[data-reloj]')!;
const cierre = seccion.querySelector<HTMLElement>('[data-cierre]')!;
const hitos = [...seccion.querySelectorAll<HTMLElement>('[data-hito]')];
const cargas = hitos.map((h) => Number(h.dataset.discos));
const primero = Number(seccion.dataset.primero);

/** Barra recta y barra del logo, como curvas de Bézier con los mismos cuatro puntos. */
const RECTA: Punto[] = [
  [120.3, 72],
  [205, 72],
  [329.6, 72],
  [414.3, 72],
];
const DOBLADA: Punto[] = [
  [145.2, 164],
  [175, 66.9],
  [362.1, 64.6],
  [389.4, 165.1],
];

/** Parte del scroll que ocupan los hitos; el resto es para armar el escudo. */
const FIN_HITOS = 0.84;
/** El primer hito no suma discos: se empieza con él ya leído, para que la barra se mueva desde el primer giro de rueda. */
const ARRANQUE = 0.7;
/** Separación entre discos, en unidades del dibujo. */
const GROSOR = 4.1;

if (conMovimiento) {
  let doblez = 0;
  let impulso = 0;
  let cargaPrevia = 0;
  let textoPrevio = '';

  seguirScroll(seccion, (avance, dt) => {
    const posicion = ARRANQUE + (avance / FIN_HITOS) * (hitos.length - ARRANQUE);
    const actual = Math.min(hitos.length - 1, Math.floor(posicion));
    const dentro = limitar(posicion - actual);
    const final = tramo(avance, FIN_HITOS, 0.985);

    // En el primer tercio de cada hito ruedan los años y entran los discos.
    const desde = actual > 0 ? cargas[actual - 1] : 0;
    const carga = desde + (cargas[actual] - desde) * suave(tramo(dentro, 0, 0.36));

    hitos.forEach((hito, i) => {
      const entra = i === 0 ? 1 : tramo(posicion, i + 0.12, i + 0.3);
      const sale = i === hitos.length - 1 ? tramo(final, 0, 0.12) : tramo(posicion, i + 1, i + 1.12);
      const ver = suave(entra) * (1 - suave(sale));
      hito.style.visibility = ver > 0 ? 'visible' : 'hidden';
      hito.style.setProperty('--ver', String(ver));
    });

    const texto = dentro < 0.36 && actual > 1 ? String(primero + Math.round(carga)) : hitos[actual].dataset.tablero!;
    if (texto !== textoPrevio) mostrarHora(tablero, texto);
    textoPrevio = texto;
    tablero.parentElement!.style.opacity = String(1 - tramo(final, 0, 0.12));

    // La barra vibra cuando cae un disco, como un resorte amortiguado.
    if (Math.floor(carga) !== Math.floor(cargaPrevia)) impulso += Math.sign(carga - cargaPrevia) * 0.9;
    cargaPrevia = carga;
    const reposo = 0.2 * (carga / discos.length) ** 2 + 0.8 * suave(tramo(final, 0.05, 0.5));
    impulso += ((reposo - doblez) * 260 - impulso * 13) * dt;
    doblez += impulso * dt;

    dibujarBarra(doblez, carga);
    armarEscudo(final);
  });
} else {
  dibujarBarra(1, 0);
}

function dibujarBarra(doblez: number, carga: number) {
  const [a, b, c, d] = RECTA.map(([x, y], i) => [
    x + (DOBLADA[i][0] - x) * doblez,
    y + (DOBLADA[i][1] - y) * doblez,
  ]) as [Punto, Punto, Punto, Punto];
  const izquierda = haciaAfuera(b, a);
  const derecha = haciaAfuera(c, d);
  // El tramo que sostiene los discos se esconde dentro de la pila cuando la barra ya tiene la forma del logo.
  const largo = ((discos.length / 2) * GROSOR + 7) * (1 - limitar(doblez));
  const punta = (p: Punto, u: Punto): Punto => [p[0] + u[0] * largo, p[1] + u[1] * largo];

  barra.setAttribute('d', `M${punta(a, izquierda)}L${a}C${b} ${c} ${d}L${punta(d, derecha)}`);

  // En el logo los discos abrazan la punta de la barra: al doblarse retroceden hasta quedar encima.
  const inicio = 4 - 13 * limitar(doblez);
  discos.forEach((disco, i) => {
    const t = limitar(carga - i);
    const [origen, u] = i % 2 ? [d, derecha] : [a, izquierda];
    const lugar = inicio + Math.floor(i / 2) * GROSOR + (1 - t) ** 2 * 230;
    const x = origen[0] + u[0] * lugar;
    const y = origen[1] + u[1] * lugar;
    const giro = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
    disco.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${giro.toFixed(2)})`);
    disco.setAttribute('opacity', t > 0 ? String(Math.min(1, t * 3)) : '0');
  });
}

function haciaAfuera(control: Punto, extremo: Punto): Punto {
  const dx = extremo[0] - control[0];
  const dy = extremo[1] - control[1];
  const largo = Math.hypot(dx, dy);
  return [dx / largo, dy / largo];
}

function armarEscudo(final: number) {
  // La cámara se aleja hasta que el escudo completo cabe en la pantalla.
  const alto = (svg.clientWidth * 459) / 463;
  const camara = suave(tramo(final, 0.05, 0.55));
  const escala = 1 + (Math.min(1, (innerHeight * 0.76) / alto) - 1) * camara;
  const superior = parseFloat(getComputedStyle(svg).top);
  const centro = (innerHeight - alto * escala) / 2 - superior + 24;
  svg.style.transform = `translateY(${Math.max(0, centro) * camara}px) scale(${escala})`;

  const contorno = tramo(final, 0.28, 0.62);
  const escudo = pieza('escudo');
  // Al completarse se quita el trazo discontinuo para que la esquina inicial cierre bien.
  escudo.setAttribute('stroke-dasharray', contorno < 1 ? '1' : 'none');
  escudo.setAttribute('stroke-dashoffset', String(1 - contorno));
  escudo.setAttribute('opacity', contorno > 0 ? '1' : '0');

  mostrar('atleta', tramo(final, 0.4, 0.58), 26);
  mostrar('rojo', tramo(final, 0.52, 0.72), 40);
  mostrar('letras', tramo(final, 0.66, 0.84), 0);

  // Los discos de los años ceden el lugar al trazo original del logo.
  mostrar('discos', tramo(final, 0.8, 0.92), 0);
  pieza('pila').setAttribute('opacity', String(1 - tramo(final, 0.86, 0.96)));
  cierre.style.setProperty('--ver', String(suave(tramo(final, 0.74, 0.92))));
}

function mostrar(nombre: string, t: number, subida: number) {
  const elemento = pieza(nombre);
  elemento.setAttribute('opacity', String(suave(t)));
  elemento.setAttribute('transform', `translate(0 ${((1 - suave(t)) * subida).toFixed(2)})`);
}
