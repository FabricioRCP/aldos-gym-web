// Hitos de la línea de tiempo. Cada año entre 1994 y el último hito es un disco en la barra.

export interface Hito {
  /** Año del hito. El prólogo (antes de 1994) no carga discos. */
  anio: number | null;
  /** Lo que marca el tablero LED cuando no es un año. */
  tablero?: string;
  titulo: string;
  texto: string;
  foto?: string;
  clip?: string;
  alt?: string;
  pie?: string;
  /** Punto de la foto que nunca se recorta, como object-position. */
  encuadre?: string;
  /** Segunda imagen. Va con las verticales: solas en un cuadro ancho perderían dos tercios. */
  par?: { foto: string; alt: string; encuadre?: string };
  /** Material del gimnasio que amplía el hito. */
  enlace?: { texto: string; url: string };
}

export const HITOS: Hito[] = [
  {
    anio: null,
    tablero: '  17',
    titulo: '«Nunca más vas a hacer deporte»',
    texto:
      'Se lo dijo un médico a Aldo Lescano a los 17 años, después de una lesión de rodilla jugando fútbol. No aceptó ese destino. Su hermana lo llevó a un gimnasio y ahí encontró los fierros.',
  },
  {
    anio: 1994,
    titulo: 'Una cochera de 20 metros cuadrados',
    texto:
      'El 21 de abril abre el gimnasio en la casa familiar, en Los Patriotas 229. Aldo tiene 19 años, máquinas caseras, un par de bancas y una polea que le regaló su hermano.',
    foto: 'archivo-maquinas',
    alt: 'Sala del primer local, con máquinas de fierro pintadas de amarillo',
    pie: 'El primer local, en imágenes de archivo',
  },
  {
    anio: 1995,
    titulo: "Nace la Copa Aldo's",
    texto:
      'Campeonato propio de fisicoculturismo, con US$ 2,000 en premios en efectivo. Se hacen diez, y las últimas llegan al auditorio del colegio San Agustín, de 1,150 butacas.',
    foto: 'archivo-poses',
    alt: 'Atletas ensayando poses sobre el parquet del primer local',
    pie: 'Ensayo de poses en Los Patriotas',
  },
  {
    anio: 2012,
    titulo: 'Escardó 374',
    texto:
      'Después de 18 años en la casa, que ya ocupaba tres pisos, el gimnasio se muda a dos cuadras. En mayo inaugura el local de hoy.',
    foto: 'archivo-inauguracion',
    alt: "Banderola de inauguración con el escudo de Aldo's Gym",
    pie: 'La inauguración, en mayo de 2012',
  },
  {
    anio: 2013,
    titulo: 'Abrir de madrugada',
    texto:
      'Se anuncia como el primer gimnasio del Perú con horario de 24 horas. Toca parar un tiempo, pero años después las madrugadas vuelven.',
    foto: 'fachada-2014',
    alt: "Fachada del local de Escardó 374 con el letrero de Aldo's Gym",
    pie: 'La fachada en octubre de 2014',
  },
  {
    anio: 2017,
    titulo: 'Entra Ronnie Coleman',
    texto:
      "El 22 de febrero el ocho veces Mr. Olympia cruza la sala con muletas y la polera roja de Aldo's Gym. En junio llega Charles Glass.",
    foto: 'coleman-entrada',
    alt: "Ronnie Coleman de espaldas, entrando a la sala con una polera roja de Aldo's Gym",
    pie: '22 de febrero de 2017',
  },
  {
    anio: 2020,
    titulo: "«Aldo's Gym no quebró»",
    texto:
      'La pandemia lo cierra nueve meses. Aldo duerme en un colchón en la oficina y sigue pagando un local vacío. A quienes ya habían pagado les promete: «Cuando podamos abrir, vas a recuperar tu gimnasio». El 15 de diciembre abre con un aviso: «¡Regresamos con más fuerza!».',
  },
  {
    anio: 2024,
    titulo: 'Treinta años',
    texto:
      'El 21 de abril la torta se parte entre alumnos, atletas y amigos de toda la vida. Ese día se estrena el documental «Juntos hasta la última repetición».',
    enlace: { texto: 'Ver el documental', url: 'https://www.facebook.com/aldosGymPeru/videos/393908530189435/' },
    foto: 'treinta-anos',
    alt: "Alumnos y amigos alrededor de la torta de los 30 años de Aldo's Gym",
    pie: '21 de abril de 2024',
  },
  {
    anio: 2025,
    titulo: 'Clase de Dorian Yates',
    texto:
      'En junio, el seis veces Mr. Olympia corrige a los alumnos máquina por máquina. Es el ídolo de Aldo desde que empezó. Ya había enseñado aquí en 2022.',
    clip: 'dorian',
    foto: 'dorian-ensena',
    encuadre: '50% 38%',
    par: {
      foto: 'dorian-jalon',
      alt: 'Dorian Yates vigilando de cerca a un alumno que jala la barra, bajo la viga «El éxito requiere sacrificio»',
      encuadre: '50% 12%',
    },
    alt: 'Dorian Yates corrigiendo un ejercicio en la sala, rodeado de alumnos',
    pie: 'Junio de 2025',
  },
  {
    anio: 2026,
    titulo: 'El reloj sigue corriendo',
    texto: 'Llegan mancuernas Hammer Strength nuevas. De madrugada aquí nunca estás solo, y el escudo es el mismo de siempre.',
    foto: 'reloj-2026',
    encuadre: '50% 14%',
    par: { foto: 'noticias/mancuernas', alt: 'Mancuernas Hammer Strength en el piso de la sala', encuadre: '50% 80%' },
    alt: 'Reloj LED de la sala marcando las 4:02 de la madrugada del 16 de diciembre de 2026',
    pie: '16 de diciembre de 2026, 4:02 a. m.',
  },
];

export const PRIMER_ANIO = 1994;
export const ULTIMO_ANIO = HITOS.at(-1)!.anio!;
/** Un disco por año cumplido. */
export const DISCOS = ULTIMO_ANIO - PRIMER_ANIO;
