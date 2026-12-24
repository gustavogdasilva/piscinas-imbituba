/**
 * A química por trás do teste interativo da página inicial.
 *
 * Faixas: Resolução Normativa DIVS/SES/SUV nº 4, de 25/08/2022, art. 16, I
 *   pH entre 7,2 e 7,8; cloro residual livre entre 0,8 e 3,0 mg/L.
 *
 * HOCl: fração do cloro livre na forma de ácido hipocloroso, a que desinfeta,
 *   calculada pelo equilíbrio HOCl <-> H+ + OCl-, com pKa = 7,54 a 25 °C.
 *   Não considera estabilizante (ácido cianúrico), que muda essa conta.
 */

export const FAIXA = {
  ph: { min: 7.2, max: 7.8 },
  cloro: { min: 0.8, max: 3.0 },
} as const;

export const PKA_HOCL = 7.54;

export function fracaoHOCl(ph: number): number {
  return 1 / (1 + 10 ** (ph - PKA_HOCL));
}

export type Situacao = 'baixo' | 'ok' | 'alto';

const situacao = (v: number, f: { min: number; max: number }): Situacao =>
  v < f.min - 1e-6 ? 'baixo' : v > f.max + 1e-6 ? 'alto' : 'ok';

export interface Leitura {
  ph: Situacao;
  cloro: Situacao;
  dentroDaNorma: boolean;
  hocl: number;
  titulo: string;
  texto: string;
}

/** Uma frase para cada combinação: [pH][cloro]. */
const FRASES: Record<Situacao, Record<Situacao, [string, string]>> = {
  ok: {
    ok: ['Dentro da norma', 'Água confortável e desinfetada. É assim que ela precisa estar todos os dias.'],
    baixo: ['Falta cloro', 'Algas e bactérias encontram espaço para crescer. A água começa a esverdear.'],
    alto: ['Cloro demais', 'Irrita pele e olhos, desbota roupa de banho e desperdiça produto.'],
  },
  baixo: {
    ok: ['Bonita, mas ácida', 'Parece limpa e engana: irrita os olhos e corrói bomba, escada e rejunte.'],
    baixo: ['Ácida e com pouco cloro', 'Agride metais e rejunte, e o cloro não dá conta de algas e bactérias.'],
    alto: ['Ácida e com cloro demais', 'A combinação que mais irrita quem nada e mais ataca os equipamentos.'],
  },
  alto: {
    ok: ['O cloro perdeu força', 'Com pH alto a água fica turva, incrusta no filtro e o cloro rende menos.'],
    baixo: ['Risco de água verde', 'Pouco cloro e pH alto: a pouca proteção que existe quase não funciona.'],
    alto: ['Produto indo embora', 'Há cloro de sobra, mas o pH alto tira a força dele. Turva e irrita.'],
  },
};

export function ler(ph: number, cloro: number): Leitura {
  const a = situacao(ph, FAIXA.ph);
  const b = situacao(cloro, FAIXA.cloro);
  const [titulo, texto] = FRASES[a][b];
  return { ph: a, cloro: b, dentroDaNorma: a === 'ok' && b === 'ok', hocl: fracaoHOCl(ph), titulo, texto };
}

const suave = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Traduz pH e cloro para a aparência da água (0 a 1). É uma ilustração:
 * na vida real a mudança leva horas ou dias e depende de sol, uso e filtração.
 */
export function aparencia(ph: number, cloro: number): { turbidez: number; algas: number } {
  const ativo = cloro * fracaoHOCl(ph);
  const algas = 1 - suave(0.02, 0.3, ativo);
  const turbidez = Math.min(1, suave(7.8, 8.3, ph) * 0.95 + algas * 0.35);
  return { turbidez, algas };
}

export const numero = (v: number, casas = 1) => v.toFixed(casas).replace('.', ',');
