const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Monta um endereço interno que funciona no GitHub Pages e em domínio próprio. */
export const url = (caminho = '') => `${base}/${caminho.replace(/^\//, '')}`;
