/** Itens da Resolução Normativa DIVS/SES/SUV nº 4, de 25/08/2022, em linguagem direta. */
export interface Item { id: string; texto: string; curto: string; art: string }
export interface Grupo { id: string; titulo: string; so?: 'clube'; itens: Item[] }

export const CHECKLIST: Grupo[] = [
  {
    id: 'equipe',
    titulo: 'Responsável e equipe',
    itens: [
      { id: 'rt', texto: 'A piscina tem responsável técnico, habilitado pelo conselho de classe', curto: 'Responsável técnico', art: 'art. 14' },
      { id: 'designado', texto: 'Quem mede a água foi treinado e designado formalmente para isso', curto: 'Pessoa treinada e designada para medir a água', art: 'art. 15' },
      { id: 'pop', texto: 'Existem procedimentos por escrito (POP) de tratamento, limpeza, medição, manutenção e operação, disponíveis para consulta', curto: 'Procedimentos por escrito (POP)', art: 'art. 8º' },
      { id: 'treino', texto: 'O treinamento da equipe tem registro', curto: 'Registro do treinamento da equipe', art: 'art. 8º' },
    ],
  },
  {
    id: 'agua',
    titulo: 'Água',
    itens: [
      { id: 'ph', texto: 'O pH de hoje está entre 7,2 e 7,8', curto: 'pH entre 7,2 e 7,8', art: 'art. 16, I, a' },
      { id: 'cloro', texto: 'O cloro livre de hoje está entre 0,8 e 3,0 mg/L', curto: 'Cloro livre entre 0,8 e 3,0 mg/L', art: 'art. 16, I, b' },
      { id: 'fundo', texto: 'Dá para ver com nitidez o fundo na parte mais funda', curto: 'Fundo visível na parte mais funda', art: 'art. 16, I, c' },
      { id: 'limpa', texto: 'Não há nada boiando nem sujeira no fundo', curto: 'Superfície e fundo limpos', art: 'art. 16, I, d' },
      { id: 'micro', texto: 'A análise microbiológica deste mês foi feita e não achou coliformes totais, E. coli nem Staphylococcus aureus', curto: 'Análise microbiológica do mês', art: 'art. 16, II, a' },
    ],
  },
  {
    id: 'registros',
    titulo: 'Registros',
    itens: [
      { id: 'ficha', texto: 'pH, cloro livre e temperaturas da água e do ambiente são anotados na ficha todos os dias', curto: 'Ficha preenchida todos os dias', art: 'arts. 9º e 13' },
      { id: 'arquivo', texto: 'As fichas dos últimos 12 meses estão guardadas', curto: 'Fichas dos últimos 12 meses guardadas', art: 'art. 13' },
      { id: 'assinatura', texto: 'O responsável técnico conferiu, assinou e datou a ficha no último mês', curto: 'Assinatura mensal do responsável técnico na ficha', art: 'art. 15' },
    ],
  },
  {
    id: 'avisos',
    titulo: 'À vista de quem usa',
    itens: [
      { id: 'laudo', texto: 'O resultado da análise do mês está exposto', curto: 'Resultado da análise exposto', art: 'art. 16, II, a' },
      { id: 'regras', texto: 'Há placa com as regras: banho antes de entrar, nada de óleos e cremes, e número máximo de banhistas', curto: 'Placa de regras com a lotação', art: 'art. 24' },
      { id: 'fundura', texto: 'A profundidade e as mudanças de inclinação estão marcadas no piso e nas paredes', curto: 'Marcação de profundidade', art: 'art. 5º, VI' },
    ],
  },
  {
    id: 'estrutura',
    titulo: 'Estrutura e segurança',
    itens: [
      { id: 'piso', texto: 'O piso em volta é antiderrapante, sem rachaduras nem pontas', curto: 'Piso antiderrapante e inteiro', art: 'art. 5º, I' },
      { id: 'revestimento', texto: 'O revestimento da piscina não tem trincas nem azulejo quebrado', curto: 'Revestimento sem trincas', art: 'art. 5º, II' },
      { id: 'barreira', texto: 'Uma barreira física separa a piscina da área de circulação', curto: 'Barreira física em volta', art: 'art. 5º, V' },
      { id: 'chuveiro', texto: 'Há chuveiro no acesso à piscina', curto: 'Chuveiro no acesso', art: 'art. 5º, VIII' },
      { id: 'ralo', texto: 'Ralos e grelhas seguem as normas da ABNT e do Corpo de Bombeiros', curto: 'Ralos e grelhas conforme ABNT e Bombeiros', art: 'art. 5º, X' },
      { id: 'emergencia', texto: 'Existe um botão, fácil de ver e alcançar, que desliga a circulação da água em emergência', curto: 'Dispositivo de parada de emergência', art: 'art. 5º, XIII' },
    ],
  },
  {
    id: 'produtos',
    titulo: 'Casa de máquinas e produtos',
    itens: [
      { id: 'casa', texto: 'A casa de máquinas tem acesso fácil, luz, ventilação e ponto de água para lavar mãos e olhos', curto: 'Casa de máquinas em ordem', art: 'art. 5º, XI' },
      { id: 'emuso', texto: 'Ali só ficam os produtos em uso, sem estoque', curto: 'Sem estoque de produto na casa de máquinas', art: 'art. 5º, XI' },
      { id: 'anvisa', texto: 'Todos os produtos são regularizados na Anvisa e estão na validade', curto: 'Produtos regularizados na Anvisa e na validade', art: 'art. 11' },
      { id: 'criancas', texto: 'Os produtos ficam em local próprio, fora do alcance de crianças', curto: 'Produtos fora do alcance de crianças', art: 'art. 28' },
      { id: 'epi', texto: 'Quem manuseia produto usa EPI, e as fichas de segurança e de emergência estão à mão', curto: 'EPI e fichas de segurança dos produtos', art: 'arts. 26 e 27' },
      { id: 'kit', texto: 'O local tem aspirador, peneira para folhas e estojo de teste', curto: 'Aspirador, peneira e estojo de teste', art: 'art. 12' },
    ],
  },
  {
    id: 'clube',
    titulo: 'Só para academias e clubes',
    so: 'clube',
    itens: [
      { id: 'atestado', texto: 'Quem usa a piscina apresentou atestado médico, renovado a cada 6 meses', curto: 'Atestado médico dos usuários', art: 'art. 18' },
      { id: 'vestiario', texto: 'Os vestiários são separados, acessíveis e têm armários com chave', curto: 'Vestiários conforme a norma', art: 'art. 20' },
    ],
  },
];

export function mensagemDoChecklist(faltam: Item[], total: number): string {
  if (!faltam.length) return `Olá! Fiz o checklist da norma de SC no site e marquei os ${total} itens. Quero falar sobre responsabilidade técnica.`;
  const lista = faltam.map((i) => `- ${i.curto}`).join('\n');
  return `Olá! Fiz o checklist da norma de SC no site. ${faltam.length === 1 ? 'Falta 1 item' : `Faltam ${faltam.length} itens`} na minha piscina:\n${lista}\nPodem me ajudar?`;
}
