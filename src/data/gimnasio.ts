// Datos del negocio en un solo lugar. Las fuentes están en el README.

export const GIMNASIO = {
  nombre: "Aldo's Gym",
  fundador: 'Aldo Lescano',
  fundacion: '1994-04-21',
  direccion: 'Av. Rafael Escardó 374',
  zona: 'Urb. Maranga, San Miguel, Lima',
  correo: 'aldosgymperu@gmail.com',
  facebook: 'https://www.facebook.com/aldosGymPeru',
  telefonos: ['929 388 471', '987 375 038'],
  lat: -12.0793081,
  lon: -77.0941013,
} as const;

/** Número de WhatsApp en formato internacional (Perú = 51). */
const WHATSAPP = '51929388471';

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const COMO_LLEGAR =
  'https://www.google.com/maps/dir/?api=1&destination=Aldo%27s+Gym%2C+Av.+Rafael+Escard%C3%B3+374%2C+San+Miguel%2C+Lima';

export const MAPA =
  'https://www.google.com/maps?q=Aldo%27s+Gym,+Av.+Rafael+Escard%C3%B3+374,+San+Miguel,+Lima&ll=-12.0793081,-77.0941013&z=17&hl=es&output=embed';

/** Precios en soles. `preventa` y `regalo` solo se muestran hasta el 31 de diciembre de 2026. */
export const PLANES = [
  { nombre: '1 mes', precio: '199', preventa: '133.30', regalo: '' },
  { nombre: '3 meses', precio: '525', preventa: '351.70', regalo: '' },
  { nombre: '6 meses', precio: '900', preventa: '603', regalo: 'Con polo Mazetoso 2.0 para los 25 primeros' },
  { nombre: '1 año', precio: '1,500', preventa: '1,005', regalo: 'Con polo y muñeco Mazetoso para los 25 primeros' },
] as const;

export const SERVICIOS = [
  {
    titulo: 'Entrenador a toda hora',
    texto: '¿Primera vez en un gimnasio? Aquí te enseñan. Hay entrenador en sala a cualquier hora, sin costo adicional y sin venderte nada.',
  },
  {
    titulo: 'Entrenador personal',
    texto: 'Si quieres a alguien pendiente solo de ti, lo contratas aparte y arman juntos tu plan.',
  },
  {
    titulo: 'Control de peso y grasa',
    texto: 'Medimos tu peso y tu porcentaje de grasa. Así se ve si la rutina está funcionando o si toca cambiarla.',
  },
  {
    titulo: 'Duchas y vestuario',
    texto: 'Entrena antes del trabajo y sal listo para el día.',
  },
  {
    titulo: 'Estantes en la sala',
    texto: 'Tus cosas se quedan a la vista mientras entrenas.',
  },
  {
    titulo: 'Cafetería fierrera',
    texto: 'Pechuga, arroz, papa y camote: comida de fierrero.',
  },
  {
    titulo: 'Suplementos y ropa',
    texto: 'Proteína, creatina, polos del gimnasio y el Mazetoso, nuestro oso 100 % fierrero.',
  },
  {
    titulo: 'Un team que compite',
    texto: "El Team Aldo's prepara y respalda a quienes quieren subir a una tarima.",
  },
] as const;

export const MARCAS = ['Hammer Strength', 'Technogym', 'Life Fitness', 'Flex Fitness', 'Precor', 'Ivanko'] as const;
