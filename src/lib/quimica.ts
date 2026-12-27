/**
 * A química por trás do teste interativo da página inicial.
 *
 * Faixas: Resolução Normativa DIVS/SES/SUV nº 4, de 25/08/2022, art. 16, I
 *   pH entre 7,2 e 7,8; cloro residual livre entre 0,8 e 3,0 mg/L.
 *
 * HOCl: fração do cloro livre na forma de ácido hipocloroso usada para ilustrar
 *   a aparência da água no simulador (pKa = 7,54 a 25 °C, sem estabilizante).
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
  titulo: string;
  texto: string;
}

/** Uma mensagem clara para cada uma das 9 combinações possíveis: [pH][cloro]. */
const FRASES: Record<Situacao, Record<Situacao, [string, string]>> = {
  ok: {
    ok: [
      'pH e cloro dentro da norma',
      'Água equilibrada, cristalina e segura para os banhistas. É o padrão exigido todos os dias pela Vigilância Sanitária de SC.',
    ],
    baixo: [
      'pH dentro da norma, cloro abaixo',
      'Mesmo com o pH certo, falta proteção contra algas e bactérias. A água pode esverdear e a piscina fica irregular para uso.',
    ],
    alto: [
      'pH dentro da norma, cloro acima',
      'Excesso de cloro irrita olhos e pele, deixa cheiro forte, desbota roupas de banho e faz o local desperdiçar produto.',
    ],
  },
  baixo: {
    ok: [
      'pH abaixo da norma, cloro na faixa',
      'A água fica ácida: pode até parecer limpa, mas arde os olhos, resseca a pele e corrói bomba, aquecedor, escada e rejunte.',
    ],
    baixo: [
      'pH e cloro abaixo da norma',
      'Água ácida e desprotegida: danifica equipamentos e revestimento enquanto abre espaço para algas e bactérias se multiplicarem.',
    ],
    alto: [
      'pH abaixo e cloro acima da norma',
      'É a combinação mais agressiva: causa forte ardência nos olhos e na pele e acelera a corrosão de metais, bombas e aquecedores.',
    ],
  },
  alto: {
    ok: [
      'pH acima da norma, cloro na faixa',
      'Com pH alto, o cloro perde grande parte do poder de desinfecção. A água tende a ficar turva e forma incrustações no filtro.',
    ],
    baixo: [
      'pH acima e cloro abaixo da norma',
      'Risco alto de água verde e turva: além de pouco cloro, o pH elevado impede que a pequena proteção existente funcione direito.',
    ],
    alto: [
      'pH e cloro acima da norma',
      'Produto jogado fora: há excesso de cloro na água, mas o pH alto trava a ação dele, deixando a piscina turva e desconfortável.',
    ],
  },
};

export function ler(ph: number, cloro: number): Leitura {
  const a = situacao(ph, FAIXA.ph);
  const b = situacao(cloro, FAIXA.cloro);
  const [titulo, texto] = FRASES[a][b];
  return { ph: a, cloro: b, dentroDaNorma: a === 'ok' && b === 'ok', titulo, texto };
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
