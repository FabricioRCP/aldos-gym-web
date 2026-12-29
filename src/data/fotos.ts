// Fotos agrupadas por carpeta para usarlas por nombre desde los datos.
import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/**/*.jpg', { eager: true });

export function foto(nombre: string): ImageMetadata {
  const modulo = archivos[`../assets/fotos/${nombre}.jpg`];
  if (!modulo) throw new Error(`No existe la foto "${nombre}" en src/assets/fotos`);
  return modulo.default;
}
