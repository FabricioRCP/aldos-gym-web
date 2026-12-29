// Relojes en hora de Lima, estado de apertura y promociones con fecha de vencimiento.
import { digitos, estadoDelGimnasio, hayPreventa } from './horario.ts';

const relojes = [...document.querySelectorAll<HTMLElement>('[data-reloj]:not([data-manual])')];

export function mostrarHora(reloj: Element, valor: string) {
  reloj.querySelectorAll<SVGElement>('.digito').forEach((digito, i) => {
    if (digito.dataset.d !== valor[i]) digito.dataset.d = valor[i];
  });
}

const actualizar = () => {
  const valor = digitos(new Date());
  relojes.forEach((reloj) => mostrarHora(reloj, valor));
};

const AVISOS = {
  domingo: ['está abierto', 'Hoy domingo atendemos de 8 a. m. a 8 p. m. De lunes a sábado, las 24 horas.'],
  'domingo-antes': ['abre a las 8', 'Los domingos atendemos de 8 a. m. a 8 p. m. De lunes a sábado, las 24 horas.'],
  'domingo-despues': ['vuelve mañana', 'Los domingos atendemos hasta las 8 p. m. De lunes a sábado, las 24 horas.'],
  especial: ['tiene horario especial', 'Hoy atendemos en horario de fiestas. Confirma por WhatsApp hasta qué hora hay sala.'],
  cerrado: ['vuelve mañana', 'Hoy descansamos: solo cerramos en Navidad y Año Nuevo. Mañana volvemos.'],
} as const;

const ahora = new Date();
const estado = estadoDelGimnasio(ahora);
if (estado !== 'abierto') {
  const [titular, aviso] = AVISOS[estado];
  document.querySelector('[data-estado]')!.textContent = titular;
  document.querySelector('[data-aviso]')!.textContent = aviso;
  document.documentElement.dataset.gimnasio = estado;
}

document.querySelectorAll<HTMLElement>('[data-preventa]').forEach((e) => (e.hidden = !hayPreventa(ahora)));
document.querySelectorAll<HTMLElement>('[data-sin-preventa]').forEach((e) => (e.hidden = hayPreventa(ahora)));

actualizar();
setInterval(actualizar, 1000);
