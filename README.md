# Aldo's Gym, sitio web

Sitio informativo de [Aldo's Gym](https://www.facebook.com/aldosGymPeru), gimnasio de San Miguel (Lima) fundado el 21 de abril de 1994 por Aldo Lescano. Es una sola página: cuenta la historia del gimnasio, muestra la sala, el team, las noticias, los precios y cómo llegar. No tiene formularios, cuentas ni pagos; todo contacto va a WhatsApp o teléfono.

**En línea:** https://aldos-gym-web.vercel.app

**Estado:** propuesta para presentar al dueño. Los buscadores no la muestran todavía (ver [Publicación](#publicación)).

## Qué hace especial al sitio

- **Entrada caminando:** el scroll mueve la cámara por un recorrido real de la sala, cuadro por cuadro.
- **Reloj LED** con la hora de Lima, igual al que cuelga en el gimnasio. El titular cambia solo en Navidad, Año Nuevo y sus vísperas.
- **Pila de pesas** con pin para ver los servicios.
- **32 años, disco por disco:** cada año es un disco. Al final la barra se dobla y se convierte en el escudo.
- **Letrero LED** con las últimas noticias.
- **Muro** con los 134 atletas del team entre 1994 y 2015, que se ilumina con el cursor.

Con «reducir movimiento» activado en el sistema, todo se lee como una página normal y sin animaciones.

## Tecnologías

[Astro 7](https://astro.build) (sitio estático), TypeScript y CSS propio. No usa librerías de animación ni base de datos.

## Instalar y ejecutar

Requiere Node.js 22.18 o superior.

```bash
npm install
npm run dev       # http://localhost:4321
npm test          # reglas de horario y preventa
npm run check     # tipos
npm run build     # genera dist/
npm run preview   # sirve dist/
```

No necesita variables de entorno. La primera compilación tarda más porque genera las versiones AVIF y WebP de cada foto.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Dirección, teléfonos, WhatsApp, precios, servicios, marcas | `src/data/gimnasio.ts` |
| Noticias (agregar al inicio de la lista) | `src/data/noticias.ts` y `src/assets/fotos/noticias/` |
| Línea de tiempo | `src/data/historia.ts` |
| Team y reseñas | `src/data/gente.ts` |
| Muro de atletas | `src/data/muro.ts` |
| Días de cierre y fin de la preventa | `src/scripts/horario.ts` (y su prueba, `horario.check.ts`) |
| Dominio | `site` en `astro.config.mjs` |

## Estructura

```
src/
  components/   una sección de la página por archivo
  data/         contenido, separado del diseño
  layouts/      <head>, metadatos y datos estructurados
  scripts/      movimiento e interacción
  styles/       colores, letras y estilos base
  assets/fotos/ originales que Astro optimiza
public/
  recorrido/    78 cuadros del recorrido, en horizontal y vertical
  clips/        videos cortos sin audio
vercel.json     cabeceras de seguridad y caché
```

## Publicación

El sitio está en Vercel, proyecto `aldos-gym-web`. Para publicar a mano, con la [CLI de Vercel](https://vercel.com/docs/cli) y sesión iniciada:

```bash
vercel --prod
```

Mientras sea una propuesta, `vercel.json` envía la cabecera `X-Robots-Tag: noindex, nofollow` para que Google no la muestre. Cuando el dueño la apruebe y estén las autorizaciones, borra esa línea y vuelve a publicar.

## De dónde salen los datos

- **Historia:** entrevistas a Aldo Lescano en YouTube y publicaciones de la página de Facebook desde 2011.
- **Muro y visitas de Jay Cutler y Markus Rühl:** publicaciones del gimnasio del 18 y 19 de abril de 2015.
- **Precios:** anuncio de la preventa verano 2027. Las promociones se ocultan solas el 1 de enero de 2027.
- **Seguidores y recomendación:** Facebook, diciembre de 2026.

### Por confirmar con el dueño

- Cuál de los dos teléfonos atiende WhatsApp (el sitio usa 929 388 471).
- Horario del 24 y 31 de diciembre y de otros feriados.
- Año exacto en que volvió el horario de 24 horas y duración del cierre por la pandemia.
- Autorización de las personas que aparecen en fotos y videos, y del autor del video del recorrido (Marvin Hong, YouTube).

## Autor

DISCA
