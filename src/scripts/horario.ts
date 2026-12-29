// Reglas de tiempo del sitio. Todo se calcula en la hora de Lima, no en la del visitante.

const LIMA = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Lima',
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
});

/** Domingos en Lima, en horas de 0 a 24. De lunes a sábado no se cierra. */
export const DOMINGO = { abre: 8, cierra: 20 };

export type Estado = 'abierto' | 'domingo' | 'domingo-antes' | 'domingo-despues' | 'especial' | 'cerrado';

export function enLima(fecha: Date) {
  const partes = Object.fromEntries(LIMA.formatToParts(fecha).map((p) => [p.type, Number(p.value)]));
  return {
    mes: partes.month,
    dia: partes.day,
    esDomingo: new Date(Date.UTC(partes.year, partes.month - 1, partes.day)).getUTCDay() === 0,
    hora: partes.hour,
    minuto: partes.minute,
    segundo: partes.second,
  };
}

/**
 * Abre 24 horas de lunes a sábado y los domingos de día. Cierra en Navidad y Año Nuevo,
 * y las vísperas tienen un horario que cambia cada año.
 */
export function estadoDelGimnasio(fecha: Date): Estado {
  const { mes, dia, hora, esDomingo } = enLima(fecha);
  if ((mes === 12 && dia === 25) || (mes === 1 && dia === 1)) return 'cerrado';
  if (mes === 12 && (dia === 24 || dia === 31)) return 'especial';
  if (esDomingo) return hora < DOMINGO.abre ? 'domingo-antes' : hora < DOMINGO.cierra ? 'domingo' : 'domingo-despues';
  return 'abierto';
}

/** Medianoche del 1 de enero de 2027 en Lima (UTC-5). */
const FIN_DE_PREVENTA = Date.UTC(2027, 0, 1, 5);

export const hayPreventa = (fecha: Date) => fecha.getTime() < FIN_DE_PREVENTA;

const dos = (n: number) => String(n).padStart(2, '0');

/** «031452»: los seis dígitos del reloj de la sala. */
export function digitos(fecha: Date): string {
  const { hora, minuto, segundo } = enLima(fecha);
  return dos(hora) + dos(minuto) + dos(segundo);
}
