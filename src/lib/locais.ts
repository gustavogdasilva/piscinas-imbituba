import type { ImageMetadata } from 'astro';
import { dados, emPrevia } from '../dados';

const fotos = import.meta.glob<{ default: ImageMetadata }>('../fotos/locais/*.{jpg,jpeg,png,webp}', { eager: true });
const foto = (nome: string) => (nome ? fotos[`../fotos/locais/${nome}`]?.default : undefined);

// Mostra todos os locais com foto; enquanto o site está em prévia, mostra os espaços prontos para receber as fotos reais.
export const locaisVisiveis = dados.locais
  .map((l) => ({ ...l, imagem: foto(l.foto) }))
  .filter((l) => l.imagem || emPrevia);
