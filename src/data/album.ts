// Álbum del gimnasio, de lo más antiguo a lo más reciente. Año y descripción salen de la publicación original en su Facebook.
export interface FotoAlbum {
  foto: string;
  epoca: string;
  pie: string;
}

export const ALBUM: FotoAlbum[] = [
  { foto: 'archivo-maquinas', epoca: 'Los inicios', pie: 'El primer local, en la casa de Los Patriotas.' },
  { foto: 'archivo-poses', epoca: 'Los inicios', pie: 'Ensayo de poses sobre el parquet de Los Patriotas.' },
  { foto: 'archivo-sala', epoca: 'Los inicios', pie: 'Entre los espejos del primer local.' },
  { foto: 'album/2014-veliz', epoca: '2014', pie: 'Ángel Veliz se prepara para el Arnold Classic.' },
  { foto: 'album/2014-press', epoca: '2014', pie: 'Press con mancuernas, a días del Arnold Classic.' },
  { foto: 'album/2014-sentadilla', epoca: '2014', pie: 'Barra a la espalda, a días del Arnold Classic.' },
  { foto: 'album/2014-jalon', epoca: '2014', pie: 'Jalón a la nuca, a días del Arnold Classic.' },
  { foto: 'album/2014-inscripcion', epoca: '2014', pie: 'El team sale del hotel a inscribirse.' },
  { foto: 'album/2015-san-miguel', epoca: '2015', pie: 'Brazos en alto en el Mr. San Miguel.' },
  { foto: 'album/2015-poses', epoca: '2015', pie: 'Mr. San Miguel, a ver quién aprieta más.' },
  { foto: 'album/2015-mr-peru', epoca: '2015', pie: 'Ganar en el Mr. Perú.' },
  { foto: 'album/2015-comparacion', epoca: '2015', pie: 'La fila completa del Mr. Perú.' },
  { foto: 'album/2015-aniversario', epoca: '2015', pie: 'Aniversario 21: todos a la foto.' },
  { foto: 'album/2015-palabras', epoca: '2015', pie: 'Unas palabras en el aniversario 21.' },
  { foto: 'album/2015-amigos', epoca: '2015', pie: 'También se vino a jugar en el aniversario 21.' },
  { foto: 'album/2016-dia-del-padre', epoca: '2016', pie: 'Día del Padre en la sala.' },
  { foto: 'coleman-charla', epoca: '2017', pie: 'Ronnie Coleman habla y no queda una silla libre.' },
  { foto: 'album/2018-torta', epoca: '2018', pie: 'La torta de los 24 años.' },
  { foto: 'album/2021-cuadriceps', epoca: '2021', pie: 'Día de pierna, con testigos.' },
  { foto: 'album/2022-noche-fierrera', epoca: '2022', pie: 'Noche Fierrera.' },
  { foto: 'album/2023-boot-camp', epoca: '2023', pie: 'Boot camp de Yarishna Ayala.' },
  { foto: 'album/2024-treinta', epoca: '2024', pie: 'Se corta la torta de los 30 años.' },
  { foto: 'escenario', epoca: '2024', pie: 'El team en el escenario.' },
  { foto: 'album/2024-camerinos', epoca: '2024', pie: 'Detrás del escenario, medalla en el pecho.' },
  { foto: 'album/2025-noche-fierrera', epoca: '2025', pie: 'Premios en la Noche Fierrera.' },
  { foto: 'album/2025-halloween', epoca: '2025', pie: 'Halloween: con máscara también cuenta la serie.' },
];
