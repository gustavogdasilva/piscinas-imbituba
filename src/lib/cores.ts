/** Cores dos reagentes usados de verdade no teste de piscina. */
type Parada = readonly [valor: number, rgb: readonly [number, number, number]];

/** Vermelho de fenol: amarelo na água ácida, laranja no ponto certo, magenta na alcalina. */
export const VERMELHO_DE_FENOL: readonly Parada[] = [
  [6.6, [243, 210, 60]],
  [7.0, [241, 168, 56]],
  [7.4, [234, 106, 58]],
  [7.8, [217, 58, 79]],
  [8.2, [185, 37, 118]],
  [8.4, [164, 30, 125]],
];

/** DPD: transparente sem cloro, rosa cada vez mais forte com cloro livre. */
export const DPD: readonly Parada[] = [
  [0, [253, 240, 245]],
  [0.5, [249, 207, 221]],
  [1, [242, 166, 193]],
  [2, [229, 112, 156]],
  [3, [213, 67, 124]],
  [5, [176, 28, 95]],
];

const rgb = (c: readonly number[]) => `rgb(${c.map(Math.round).join(' ')})`;

export function corDoReagente(escala: readonly Parada[], v: number): string {
  if (v <= escala[0][0]) return rgb(escala[0][1]);
  for (let i = 1; i < escala.length; i++) {
    const [b, cb] = escala[i];
    if (v <= b) {
      const [a, ca] = escala[i - 1];
      const t = (v - a) / (b - a);
      return rgb(ca.map((x, k) => x + (cb[k] - x) * t));
    }
  }
  return rgb(escala[escala.length - 1][1]);
}

export function faixaDeCores(escala: readonly Parada[]): string {
  const a = escala[0][0];
  const b = escala[escala.length - 1][0];
  return `linear-gradient(90deg, ${escala.map(([v, c]) => `${rgb(c)} ${(((v - a) / (b - a)) * 100).toFixed(1)}%`).join(', ')})`;
}
