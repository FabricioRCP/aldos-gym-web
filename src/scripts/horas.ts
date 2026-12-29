import { conMovimiento } from './avance.ts';
import { enLima } from './horario.ts';
import { mostrarHora } from './reloj.ts';

const seccion = document.querySelector<HTMLElement>('[data-horas]')!;
const mando = seccion.querySelector('input')!;
const reloj = seccion.querySelector('[data-reloj]')!;
const mensaje = seccion.querySelector('[data-mensaje]')!;
const videos = [...seccion.querySelectorAll('video')];
let visible = false;

const reproducir = () =>
  videos.forEach((video) => {
    if (conMovimiento && visible && video.classList.contains('activo')) video.play().catch(() => {});
    else video.pause();
  });

function elegir() {
  const minutos = Number(mando.value);
  const hora = Math.floor(minutos / 60);
  const minuto = String(minutos % 60).padStart(2, '0');
  mostrarHora(reloj, String(hora).padStart(2, '0') + minuto);

  const activo = videos.find((video) => hora < Number(video.dataset.hasta))!;
  mando.setAttribute(
    'aria-valuetext',
    `${hora % 12 || 12}:${minuto} ${hora < 12 ? 'a. m.' : 'p. m.'}, abierto. ${activo.dataset.texto}`,
  );
  if (activo.classList.contains('activo')) return;

  mensaje.textContent = activo.dataset.texto!;
  videos.forEach((video) => video.classList.toggle('activo', video === activo));
  if (activo.preload === 'none') activo.preload = 'auto';
  reproducir();
}

// Parte de la hora real en Lima, salvo que sea de día: ahí el titular de las 4 de la mañana dice más.
const { hora } = enLima(new Date());
if (hora >= 22 || hora < 5) mando.value = String(hora * 60);
mando.addEventListener('input', elegir);
elegir();

new IntersectionObserver(([entrada]) => {
  visible = entrada.isIntersecting;
  reproducir();
}).observe(seccion);
