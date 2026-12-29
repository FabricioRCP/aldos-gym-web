// Prueba de las reglas de tiempo: npm test
import assert from 'node:assert/strict';
import { digitos, estadoDelGimnasio, hayPreventa } from './horario.ts';

const lima = (iso: string) => new Date(`${iso}-05:00`);

assert.equal(estadoDelGimnasio(lima('2026-12-28T03:14:00')), 'abierto');
assert.equal(estadoDelGimnasio(lima('2026-12-24T10:00:00')), 'especial');
assert.equal(estadoDelGimnasio(lima('2026-12-25T00:00:00')), 'cerrado');
assert.equal(estadoDelGimnasio(lima('2026-12-25T23:59:59')), 'cerrado');
assert.equal(estadoDelGimnasio(lima('2026-12-26T00:00:00')), 'abierto');
assert.equal(estadoDelGimnasio(lima('2026-12-31T20:00:00')), 'especial');
assert.equal(estadoDelGimnasio(lima('2027-01-01T12:00:00')), 'cerrado');

// Sábado de madrugada abre; el domingo solo de 8 a. m. a 8 p. m.; el lunes vuelve a las 24 horas.
assert.equal(estadoDelGimnasio(lima('2027-01-09T23:59:59')), 'abierto');
assert.equal(estadoDelGimnasio(lima('2027-01-10T00:00:00')), 'domingo-antes');
assert.equal(estadoDelGimnasio(lima('2027-01-10T08:00:00')), 'domingo');
assert.equal(estadoDelGimnasio(lima('2027-01-10T19:59:59')), 'domingo');
assert.equal(estadoDelGimnasio(lima('2027-01-10T20:00:00')), 'domingo-despues');
assert.equal(estadoDelGimnasio(lima('2027-01-11T00:00:00')), 'abierto');
// Un feriado que cae domingo manda sobre el horario del domingo.
assert.equal(estadoDelGimnasio(lima('2033-12-25T10:00:00')), 'cerrado');

// En Madrid ya es 25 de diciembre, pero en Lima sigue siendo 24.
assert.equal(estadoDelGimnasio(new Date('2026-12-25T01:00:00+01:00')), 'especial');

assert.equal(hayPreventa(lima('2026-12-31T23:59:59')), true);
assert.equal(hayPreventa(lima('2027-01-01T00:00:00')), false);

assert.equal(digitos(lima('2026-12-28T00:05:09')), '000509');
assert.equal(digitos(lima('2026-12-28T16:02:50')), '160250');

console.log('horario: todas las comprobaciones pasaron');
