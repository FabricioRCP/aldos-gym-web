// Novedades del gimnasio, tomadas de sus publicaciones de Facebook. Para agregar una, súmala al inicio de la lista
// y guarda su foto vertical en `src/assets/fotos/noticias/`. La portada del sitio muestra las cuatro primeras.

export interface Noticia {
  /** Fecha de publicación, «AAAA-MM-DD». */
  fecha: string;
  titulo: string;
  texto: string;
  /** Versión corta para el letrero LED. */
  letrero: string;
  foto: string;
  alt: string;
  /** Publicación original. */
  enlace: string;
}

export const NOTICIAS: Noticia[] = [
  {
    fecha: '2026-11-29',
    titulo: 'Primeros auxilios entre las máquinas',
    texto:
      'El doctor Ángel Hernández capacitó a los entrenadores y al personal: qué riesgos hay en una sala y cómo actuar si alguien se lesiona.',
    letrero: 'Entrenadores capacitados en primeros auxilios',
    foto: 'primeros-auxilios',
    alt: 'Personal del gimnasio sentado en la sala, atentos a un médico de espaldas a la cámara',
    enlace: 'https://www.facebook.com/reel/1394291232593544',
  },
  {
    fecha: '2026-10-13',
    titulo: 'Mazetoso ya tiene muñeco',
    texto: 'El oso de la casa salió de los polos: es un muñeco de edición limitada, con caja, mancuernas y short del gimnasio.',
    letrero: 'Llegó el muñeco Mazetoso, edición limitada',
    foto: 'mazetoso',
    alt: 'Muñeco de un oso musculoso con short del gimnasio, sobre el hombro de un miembro del staff',
    enlace: 'https://www.facebook.com/reel/1821377462284230',
  },
  {
    fecha: '2026-08-29',
    titulo: 'Qué hacer si tiembla mientras entrenas',
    texto:
      'Conserva la calma, baja el peso y ve a una de las zonas seguras. La salida lleva directo al estacionamiento de la entrada.',
    letrero: 'Zonas seguras y salida marcadas en caso de sismo',
    foto: 'zonas-seguras',
    alt: "Entrada de Aldo's Gym de noche, vista desde el estacionamiento",
    enlace: 'https://www.facebook.com/reel/1856471812198490',
  },
  {
    fecha: '2026-08-08',
    titulo: 'Mancuernas nuevas',
    texto: 'Llegaron las Hammer Strength: más variedad y más peso para seguir subiendo.',
    letrero: 'Mancuernas Hammer Strength nuevas en la sala',
    foto: 'mancuernas',
    alt: 'Mancuernas Hammer Strength de 40 y 50 libras en el piso de la sala, a contraluz',
    enlace: 'https://www.facebook.com/reel/1373450761598379',
  },
];
