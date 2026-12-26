# Site da empresa de química da água

Site de responsabilidade técnica e tratamento de água de piscinas em Imbituba e região.

## Mudar nome, telefone, e-mail, cidades e currículos

Tudo fica em um arquivo só: [`src/dados.ts`](src/dados.ts).

1. Abra o arquivo no GitHub e clique no lápis (Edit this file).
2. Mude o que está entre aspas. Exemplo: `whatsapp: '5548999990000'`.
3. Quando o nome da empresa for definitivo, troque `nomeProvisorio: true` por `false`.
4. Clique em **Commit changes**. A nova versão entra no ar em cerca de um minuto.

O aviso "Prévia do site" no fim da página some sozinho quando o nome e o WhatsApp estiverem preenchidos. Enquanto ele aparece, o site pede ao Google para não ser listado.

## Colocar as fotos da equipe

1. Envie a foto para a pasta `src/fotos` (por exemplo, `giovani.jpg`).
2. Em `src/dados.ts`, escreva o nome do arquivo em `foto`: `foto: 'giovani.jpg'`.

Funciona melhor com foto em pé, do peito para cima, com pelo menos 400 × 480 pixels.

## Colocar as fotos das piscinas atendidas (carrossel)

1. Envie a foto para a pasta `src/fotos/locais` (por exemplo, `condominio-sol.jpg`). Prefira fotos deitadas (proporção 4:3) e sem metadados EXIF de localização.
2. Em `src/dados.ts`, edite a lista `locais` com `nome`, `tipo`, `cidade` e o nome do arquivo em `foto`.

## Páginas

| Página | Para que serve |
| --- | --- |
| Início | Apresenta o serviço, a equipe e o contato |
| `/norma/` | Checklist da norma de SC para síndicos e gestores |
| `/ficha/` | Ficha mensal de controle da água, para imprimir |
| `/placa/` | Placa de regras com cálculo de lotação, para imprimir |

## Usar um domínio próprio

1. Compre o domínio. A Cloudflare vende `.com`, mas não vende `.com.br`: esse se compra no [Registro.br](https://registro.br).
2. No GitHub, em **Settings > Pages > Custom domain**, escreva o endereço com www. Exemplo: `www.suaempresa.com.br`.
3. Em `src/dados.ts`, preencha `dominio` com o mesmo endereço.
4. No painel de DNS do domínio, crie os registros da tabela abaixo. Na Cloudflare, deixe todos como **DNS only** (nuvem cinza).
5. Quando o GitHub liberar, marque **Enforce HTTPS** na mesma tela do passo 2. Pode levar até 24 horas.

| Tipo | Nome | Valor |
| --- | --- | --- |
| CNAME | www | gustavogdasilva.github.io |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Faça tudo de uma vez: assim que o passo 2 é salvo, o link antigo passa a levar para o domínio novo.

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) 22.23.4 ou mais novo.

```
npm install
npm run dev
```

Depois abra o endereço que aparece no terminal. Para conferir a versão final: `npm run build` e `npm run preview`.

## O que não colocar aqui

Este repositório é público. Não envie propostas, contratos, CPF nem dados de clientes. PDFs e arquivos do Word já são ignorados pelo `.gitignore`.

## Fontes

- Resolução Normativa DIVS/SES/SUV nº 4, de 25/08/2022 (piscinas em Santa Catarina), conferida em 24/12/2026.
- Malha municipal: IBGE.
- Fontes tipográficas Asap e Nanum Pen Script (SIL Open Font License).
