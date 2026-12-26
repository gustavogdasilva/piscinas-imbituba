/**
 * ============================================================
 *  DADOS DO SITE: é aqui que você muda nome, telefone, e-mail,
 *  cidades e currículos. O resto do site se ajusta sozinho.
 * ============================================================
 *
 *  Depois de editar, salve e envie para o GitHub. O site publica
 *  a nova versão em cerca de um minuto.
 */

export const dados = {
  /* ---------- PREENCHER ---------- */

  /** Nome da empresa. Enquanto for provisório, deixe `nomeProvisorio: true`. */
  nome: 'Silva & Santos',
  descritor: 'Química da água',
  nomeProvisorio: true,

  /** WhatsApp só com números: 55 + DDD + número. Exemplo: '5548999990000' */
  whatsapp: '',

  /** Opcionais. Deixe '' para não aparecer no site. */
  email: '',
  instagram: '', // só o usuário, sem @
  cnpj: '',

  /** Domínio próprio, quando existir. Exemplo: 'www.suaempresa.com.br' */
  dominio: '',

  /* ---------- ONDE ATENDEM ---------- */

  cidadeBase: 'Imbituba',
  uf: 'SC',
  cidadesVizinhas: [
    'Garopaba', 'Laguna', 'Tubarão', 'Criciúma',
    'Paulo Lopes', 'Imaruí', 'Pescaria Brava', 'Capivari de Baixo',
    'Jaguaruna', 'Sangão', 'Morro da Fumaça', 'Içara', 'Balneário Rincão',
  ],

  /* ---------- EQUIPE ---------- */

  equipe: [
    {
      id: 'maria-da-gloria',
      nome: 'Maria da Glória da Silva Santos',
      titulo: 'Engenheira Química',
      formacao: 'Mestre em Engenharia Ambiental',
      registro: 'CRQ 13300056',
      foto: '', // exemplo: 'maria-da-gloria.jpg', dentro de src/fotos
      resumo: 'Por 17 anos foi a responsável técnica do laboratório de águas e efluentes da Unesc. Laudo de água, para ela, é rotina.',
      experiencias: [
        {
          cargo: 'Assessoria e responsabilidade técnica de água de piscinas',
          local: '',
          inicio: null,
          fim: null,
        },
        {
          cargo: 'Responsável técnica do Laboratório de Águas e Efluentes',
          local: 'Ipat/Unesc, Criciúma',
          inicio: 2000,
          fim: 2017,
        },
        {
          cargo: 'Coordenadora dos Laboratórios Ambientais',
          local: 'Ipat/Unesc, Criciúma',
          inicio: 2011,
          fim: 2017,
        },
      ],
    },
    {
      id: 'giovani',
      nome: 'Giovani José da Silva',
      titulo: 'Químico Industrial',
      formacao: '',
      registro: 'CRQ 13200262',
      foto: '',
      resumo: 'Opera a estação que trata a água distribuída em Imbituba. Medir, corrigir e registrar todo dia já é o trabalho dele.',
      experiencias: [
        {
          cargo: 'Operador da Estação de Tratamento de Água para consumo humano (ETA)',
          local: 'Imbituba',
          inicio: 2014,
          fim: null,
        },
      ],
    },
  ],

  /* ---------- LOCAIS ATENDIDOS (CARROSSEL) ---------- */
  // Para colocar fotos reais: envie o arquivo para src/fotos/locais/
  // e escreva o nome em `foto` (exemplo: 'hotel-mar.jpg').
  locais: [
    {
      nome: 'Residencial em Imbituba',
      tipo: 'Condomínio',
      cidade: 'Imbituba',
      foto: '',
    },
    {
      nome: 'Pousada no litoral',
      tipo: 'Hotel e pousada',
      cidade: 'Garopaba',
      foto: '',
    },
    {
      nome: 'Clube recreativo',
      tipo: 'Clube',
      cidade: 'Laguna',
      foto: '',
    },
    {
      nome: 'Condomínio residencial',
      tipo: 'Condomínio',
      cidade: 'Tubarão',
      foto: '',
    },
    {
      nome: 'Academia de natação',
      tipo: 'Academia',
      cidade: 'Criciúma',
      foto: '',
    },
  ],
} as const;

/* ============================================================
 *  Daqui para baixo é automático. Não precisa mexer.
 * ============================================================ */

export const whatsappNumero = dados.whatsapp.replace(/\D/g, '');
export const emailContato = dados.email.trim();
export const instagramUsuario = dados.instagram.trim().replace(/^@+/, '');

/** O que ainda falta para o site poder ser divulgado. */
export const pendencias: string[] = [
  ...(dados.nomeProvisorio ? ['nome da empresa'] : []),
  ...(whatsappNumero ? [] : ['número de WhatsApp']),
];

export const emPrevia = pendencias.length > 0;

export const regiao = `${dados.cidadeBase} e região`;

/** Link do WhatsApp com a mensagem pronta. Sem número, o WhatsApp pede para escolher o contato. */
export function linkWhats(mensagem: string): string {
  return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

/** 5548999990000 -> (48) 99999-0000 */
export function whatsFormatado(): string {
  const n = whatsappNumero.replace(/^55/, '');
  if (n.length < 10) return '';
  return `(${n.slice(0, 2)}) ${n.slice(2, -4)}-${n.slice(-4)}`;
}

export const MENSAGEM_PADRAO = 'Olá! Vim pelo site e quero uma proposta para a piscina do meu local.';
