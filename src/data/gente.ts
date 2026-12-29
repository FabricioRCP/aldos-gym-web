// Personas que aparecen con nombre en el sitio. Los nombres salen de los afiches y publicaciones del gimnasio.

/** `cara`: dónde está el rostro a lo ancho de la foto (%), para que las tiras angostas no lo corten. */
export const TEAM = [
  { foto: 'lizarzaburu', nombre: 'Sebastián Lizarzaburu', categoria: "Men's Physique", cara: 56 },
  { foto: 'macedo', nombre: 'Carlos Macedo', categoria: 'Fisicoculturismo', cara: 29 },
  { foto: 'bravo', nombre: 'Elita Bravo', categoria: 'Wellness', cara: 62 },
  { foto: 'castillejo', nombre: 'Víctor Castillejo', categoria: "Men's Physique", cara: 52 },
  { foto: 'calero', nombre: 'Robert Calero', categoria: 'Fisicoculturismo', cara: 70 },
  { foto: 'elias', nombre: 'Lucy Elias', categoria: 'Wellness', cara: 42 },
  { foto: 'nakandakare', nombre: 'Pablo Nakandakare', categoria: "Men's Physique", cara: 51 },
  { foto: 'villanueva', nombre: 'Mafer Villanueva', categoria: 'Bikini', cara: 64 },
  { foto: 'iraola', nombre: 'Luis Alfredo Iraola', categoria: 'Culturismo clásico', cara: 22 },
  { foto: 'tello', nombre: 'Piero Tello', categoria: "Men's Physique", cara: 34 },
  { foto: 'nunez', nombre: 'Paula Núñez', categoria: 'Bikini', cara: 41 },
  { foto: 'gonzales', nombre: 'Héctor Gonzáles', categoria: 'Culturismo clásico', cara: 29 },
  { foto: 'basto', nombre: 'Jose Luis Basto', categoria: 'Fisicoculturismo', cara: 57 },
] as const;

export const RESENAS = [
  { texto: 'Atención A1, siempre hay un entrenador para darte la mano, buenas máquinas.', autor: 'Claudia S., en Google' },
  { texto: 'Definitivamente soy un ALDOS GYM lover.', autor: 'Ricardo V., en Facebook' },
  { texto: 'Saludos al mejor Gym más fierrero del Perú.', autor: 'Carlos M., en Facebook' },
] as const;
