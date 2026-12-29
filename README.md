# Aldo's Gym, sitio web

**Ver la web: https://aldos-gym-web.vercel.app**

[![Recorrido por la sala de Aldo's Gym al bajar por la página](docs/capturas/recorrido.webp)](https://aldos-gym-web.vercel.app)

Sitio informativo de [Aldo's Gym](https://www.facebook.com/aldosGymPeru), el gimnasio que Aldo Lescano fundó el 21 de abril de 1994 en San Miguel, Lima. Una sola página cuenta su historia y muestra la sala, el team, las noticias, los precios y cómo llegar. No tiene formularios, cuentas ni pagos: todo contacto va a WhatsApp o al teléfono del gimnasio.

Es una propuesta de [DISCA](https://disca-web.vercel.app) para el gimnasio, todavía no su sitio oficial.

## La página por dentro

### Una pared de fotos

Mientras la frase del fundador se enciende, pasan al lado 26 fotos del gimnasio, desde el primer local hasta hoy. Al tocar una se abre el álbum en grande, con su año.

![Collage de fotos junto a la frase del fundador y el álbum abierto](docs/capturas/album.webp)

### 32 años, disco por disco

Cada año del gimnasio es un disco. Al final, la barra cargada se dobla y se convierte en el escudo.

![La barra de la línea de tiempo se dobla hasta formar el escudo](docs/capturas/historia.webp)

### El reloj de la sala

El mismo reloj LED que cuelga en el gimnasio marca la hora de Lima. El titular cambia solo los domingos, en Navidad, en Año Nuevo y en sus vísperas. Más abajo, un disco deja elegir a qué hora entrenar.

![Sección de horarios con el reloj LED y el disco deslizante](docs/capturas/horas.jpg)

### Mueve el pin

Los servicios son las placas de una pila de pesas. Se eligen moviendo el pin, con el mouse, el dedo o el teclado.

![Servicios del gimnasio como placas de una pila de pesas](docs/capturas/pila.jpg)

### El muro del team

Los 15 atletas con más campeonatos, alumbrados por el cursor como con una linterna. Un desplegable muestra a los 134 que compitieron entre 1994 y 2015.

![Muro con los nombres de los atletas](docs/capturas/muro.jpg)

### Últimas noticias

Cada nota enlaza al video original. Encima, un letrero LED pasa los titulares.

![Cuatro noticias del gimnasio con su foto y su fecha](docs/capturas/noticias.jpg)

### En el celular

![Cuatro pantallas de la web en un celular](docs/capturas/movil.jpg)

Con «reducir movimiento» activado en el sistema, todo se lee como una página normal, sin animaciones.

## Tecnologías

- [Astro 7](https://astro.build): sitio estático, con cada foto en AVIF y WebP a varios tamaños.
- TypeScript y CSS propios. Sin librerías de animación: unos 10 KB de JavaScript en total.
- [Vercel](https://vercel.com), con política de seguridad de contenido en `vercel.json`.

## Instalar y ejecutar

Requiere Node.js 22.18 o superior.

```bash
git clone https://github.com/FabricioRCP/aldos-gym-web.git
cd aldos-gym-web
npm install
npm run dev       # http://localhost:4321
```

Otros comandos:

```bash
npm test          # reglas de horario y preventa
npm run check     # tipos
npm run build     # genera dist/ y comprueba que las animaciones del scroll lleguen enteras
npm run preview   # sirve dist/
```

No necesita variables de entorno. La primera compilación tarda unos minutos porque genera todas las versiones de las fotos.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Dirección, teléfonos, WhatsApp, precios, servicios, marcas | `src/data/gimnasio.ts` |
| Noticias (agregar al inicio de la lista) | `src/data/noticias.ts` y `src/assets/fotos/noticias/` |
| Línea de tiempo | `src/data/historia.ts` |
| Álbum de fotos (collage y galería) | `src/data/album.ts` y `src/assets/fotos/album/` |
| Team y reseñas | `src/data/gente.ts` |
| Muro de atletas | `src/data/muro.ts` |
| Horario del domingo, días de cierre y fin de la preventa | `src/scripts/horario.ts` (y su prueba, `horario.check.ts`) |
| Textos del horario | `src/scripts/reloj.ts`, `Entrada.astro` y `Horas.astro` |
| Dominio | `site` en `astro.config.mjs` |

## Estructura

```
src/
  components/   una sección de la página por archivo
  data/         contenido, separado del diseño
  layouts/      <head>, metadatos y datos estructurados
  scripts/      movimiento, interacción y reglas de horario
  styles/       colores, letras y estilos base
  assets/fotos/ originales que Astro optimiza
public/
  recorrido/    78 cuadros del recorrido, en horizontal y vertical
  clips/        videos cortos sin audio
docs/capturas/  imágenes de este README
vercel.json     cabeceras de seguridad y caché
```

## Publicación

El sitio está en Vercel, proyecto `aldos-gym-web`. Se publica con la [CLI de Vercel](https://vercel.com/docs/cli) y la sesión iniciada:

```bash
vercel --prod
```

Mientras sea una propuesta, `vercel.json` envía la cabecera `X-Robots-Tag: noindex, nofollow` para que los buscadores no muestren la web. Al aprobarse, se borra esa línea y se vuelve a publicar.

## De dónde salen los datos

- **Historia:** entrevistas a Aldo Lescano en YouTube y publicaciones de la página de Facebook desde 2011.
- **Muro y visitas de Jay Cutler y Markus Rühl:** publicaciones del gimnasio del 18 y 19 de abril de 2015.
- **Horario:** ficha de Google Maps del 28 de diciembre de 2026 y entrevista a Aldo Lescano.
- **Precios:** anuncio de la preventa verano 2027, con sus regalos y condiciones. Todo eso se oculta solo el 1 de enero de 2027.
- **Seguidores:** Facebook, diciembre de 2026.

## Derechos

El nombre, el escudo, las fotos y los videos pertenecen a Aldo's Gym y a sus autores; el recorrido de la entrada sale de un video de Marvin Hong en YouTube. Que el repositorio sea público no autoriza a reutilizarlos.

## Autor

Fabricio Ricapa, [DISCA](https://disca-web.vercel.app)
