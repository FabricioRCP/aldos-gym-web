// Álbum en grande: se abre en la foto tocada y se recorre con el dedo, los botones o las flechas.
import { conMovimiento } from './avance.ts';

const album = document.querySelector<HTMLDialogElement>('dialog[data-album]')!;
const tira = album.querySelector('ul')!;
const fotos = [...tira.children];
let actual = 0;

const ver = (i: number, behavior: ScrollBehavior) => {
  actual = i;
  fotos[i].scrollIntoView({ inline: 'center', block: 'nearest', behavior });
};

const irA = (i: number) => {
  const destino = (i + fotos.length) % fotos.length;
  // Del final al inicio salta directo: deslizar por todas las fotos marearía.
  ver(destino, conMovimiento && Math.abs(destino - actual) === 1 ? 'smooth' : 'instant');
};

// Si se deslizó con el dedo, la actual es la que quedó más cerca del centro.
tira.addEventListener('scrollend', () => {
  const alCentro = fotos.map((f) => {
    const { left, width } = f.getBoundingClientRect();
    return Math.abs(left + width / 2 - innerWidth / 2);
  });
  actual = alCentro.indexOf(Math.min(...alCentro));
});

document.querySelectorAll<HTMLElement>('[data-ver-foto]').forEach((e) =>
  e.addEventListener('click', () => {
    album.showModal();
    ver(Number(e.dataset.verFoto), 'instant');
  }),
);

album.addEventListener('click', ({ target }) => {
  const tocado = target as Element;
  const paso = tocado.closest<HTMLElement>('[data-paso]')?.dataset.paso;
  const foto = tocado.closest('li');
  if (paso) irA(actual + Number(paso));
  else if (foto) irA(fotos.indexOf(foto));
  else if (!tocado.closest('.mandos') || tocado.closest('[data-cerrar]')) album.close();
});

album.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  irA(actual + (e.key === 'ArrowRight' ? 1 : -1));
});
