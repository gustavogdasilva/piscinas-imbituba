/** Monta a mensagem do WhatsApp a partir do que a pessoa marcou no formulário. */
export interface Pedido {
  lugar: string;
  cidade: string;
  piscinas: string;
  lago: boolean;
  ete: boolean;
  rt: string;
  nome: string;
}

export const LUGARES = [
  ['condominio', 'Condomínio', 'um condomínio'],
  ['hotel', 'Hotel ou pousada', 'um hotel ou pousada'],
  ['clube', 'Clube', 'um clube'],
  ['academia', 'Academia', 'uma academia'],
  ['escola', 'Escola', 'uma escola'],
  ['outro', 'Outro', 'um local'],
] as const;

export const QUANTAS = [
  ['1', '1', '1 piscina'],
  ['2', '2', '2 piscinas'],
  ['3', '3 ou mais', '3 ou mais piscinas'],
] as const;

export const TEM_RT = [
  ['nao', 'Não', 'Ainda não temos responsável técnico.'],
  ['sim', 'Sim', 'Já temos responsável técnico e queremos comparar.'],
  ['nao-sei', 'Não sei', 'Não sei se temos responsável técnico.'],
] as const;

export const PEDIDO_INICIAL: Pedido = { lugar: 'condominio', cidade: 'Imbituba', piscinas: '1', lago: false, ete: false, rt: 'nao', nome: '' };

const frase = (lista: readonly (readonly [string, string, string])[], id: string) => lista.find(([k]) => k === id)?.[2] ?? '';

export function montarMensagem(p: Pedido): string {
  const nome = p.nome.trim();
  const extras = [p.lago && 'um lago ornamental', p.ete && 'uma estação de tratamento de efluentes'].filter(Boolean) as string[];
  const itens = [frase(QUANTAS, p.piscinas), ...extras];
  const tem = itens.length > 1 ? `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}` : itens[0];
  const onde = p.cidade === 'outra' ? 'em outra cidade da região' : `em ${p.cidade}`;
  return [
    nome ? `Olá! Meu nome é ${nome} e vim pelo site.` : 'Olá! Vim pelo site.',
    `Quero uma proposta para ${frase(LUGARES, p.lugar)} ${onde}, com ${tem}.`,
    frase(TEM_RT, p.rt),
  ].join('\n');
}
