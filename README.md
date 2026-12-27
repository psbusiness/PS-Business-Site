# PS Business — Site

Site institucional do **PS Business Group**, grupo empresarial binacional (Brasil · Paraguai) com 10 empresas em setores estratégicos.

- Site publicado: <https://psbusiness.com.br> (hospedado na Vercel, projeto "psbusiness")
- Projeto no Lovable: "PS Business Group - Site" (editor: <https://lovable.dev/projects/94ff9dc7-6b12-4682-a9ca-e83a082fc580>)

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | TanStack Start + TanStack Router (React 19) |
| Estilo | Tailwind CSS 4 |
| Animação | framer-motion |
| Validação | Zod |
| Build | Vite 7 (configuração `@lovable.dev/vite-tanstack-config`); publicação no Lovable em Cloudflare Workers |
| Medição | Google Analytics 4, carregado só após o aceite de cookies |
| Contato | Google Forms, enviado pelo servidor do site (`src/lib/contact.ts`) |

## Como rodar localmente

Requisitos: Node 20.19+ ou 22.12+ (exigência do Vite 7) e [bun](https://bun.sh) (o Lovable usa bun; o lockfile é `bun.lockb`).

```bash
bun install
bun run dev      # servidor de desenvolvimento
bun run build    # build de produção
bun run lint     # ESLint
bun run test     # testes unitários
bun run test:e2e # testes de ponta a ponta (antes: npx playwright install chromium webkit)
bun run format   # Prettier
```

O projeto não exige variáveis de ambiente.

Imagens ficam em WebP em `src/assets/`. Para um logo novo de empresa, use um quadrado de 480×480 px com o próprio fundo do logo.

## Estrutura

```
src/
  routes/           páginas: home em PT (index.tsx), ES (es.tsx) e EN (en.tsx); privacidade, termos e aviso-legal
  components/       HomePage (monta a home), cabeçalho, rodapé, cartão de empresa, banner de cookies, tela de erro
  components/home/  uma seção da home por arquivo (Hero, Principles, About, Companies, Management, CallToAction, Contact)
  lib/              contact.ts (formulário), rate-limit.ts, analytics.ts, cookie-consent.ts, security-headers.ts e
                    homeHead.ts (título, descrição e hreflang por idioma)
  data/             companies.ts — as 10 empresas do grupo (nome, setor, descrição, site, logo)
  i18n/             pt.ts, es.ts e en.ts (textos), config.ts (endereços e tradução), legal-en.tsx (textos legais em EN)
  assets/           logos das empresas e imagens do site
  start.ts          cabeçalhos de segurança e proteção do formulário
e2e/                testes de ponta a ponta (Playwright)
public/             favicon, og-image.jpg (compartilhamento), robots.txt, sitemap.xml, llms.txt
docs/               diagnóstico e anotações do projeto
roadmap.md          validações antigas
AGENTS.md           orientações de arquitetura lidas pelo agente do Lovable
```

## Tarefas comuns

**Adicionar ou editar uma empresa** — edite `src/data/companies.ts`. Cada empresa tem textos em PT, ES e EN e um logo em `src/assets/logos/`. Sem o campo `url`, o cartão mostra "Site em breve" e não vira link.

**Editar textos do site** — os textos ficam em `src/i18n/` (`pt.ts`, `es.ts` e `en.ts`). Toda chave nova precisa existir nos três idiomas. A home tem um endereço por idioma: `/` (PT), `/es` e `/en`; título e descrição de cada uma são as chaves `meta.title` e `meta.description`. As páginas legais usam o último idioma escolhido.

**Formulário de contato** — o envio está em `src/lib/contact.ts` (`GFORM_ACTION` e `GFORM_ENTRY`), para o formulário do Google "Contato" (campos Nome, E-mail e Mensagem). O envio é feito pelo servidor do site, que lê a resposta do Google: o visitante só vê "Mensagem enviada" quando o Google registrou a resposta; se não, vê o erro com o e-mail de contato. Para receber aviso por e-mail a cada mensagem, ative no Google Forms: Respostas → ⋮ → "Receber notificações por e-mail".

O servidor aceita até 5 envios por visitante a cada 10 minutos (`src/lib/rate-limit.ts`). O contador fica na memória de cada instância: barra repetição simples, não um ataque distribuído.

**Analytics e cookies** — `src/lib/analytics.ts` (GA4), `src/lib/cookie-consent.ts` (escolha do visitante) e `src/components/CookieBanner.tsx`. O Google Analytics só é carregado depois que o visitante aceita os cookies.

**Fontes** — Fraunces e Inter são servidas pelo próprio site (`src/fonts.css`), sem chamadas ao Google Fonts.

**Segurança** — `src/start.ts` aplica os cabeçalhos e a CSP (um nonce por página libera só os scripts do próprio servidor) e recusa envios do formulário vindos de outros sites. `vite.config.ts` repete os cabeçalhos fixos nos arquivos estáticos. Um script externo novo só funciona se a origem dele entrar na CSP em `src/lib/security-headers.ts`.

**Testes** — `bun run test` (formulário, limite de envios, Analytics, traduções e empresas). `bun run test:e2e` testa no navegador os idiomas, os cookies, o formulário, o menu do celular e a página sem JavaScript, no computador, no celular e no motor do Safari, sem enviar nada ao Google. A CI roda tudo em cada pull request.

## Fluxo de trabalho: Lovable → GitHub → Vercel

O Lovable sincroniza nos dois sentidos com a branch `main` deste repositório, e a Vercel publica automaticamente cada commit na `main` em <https://psbusiness.com.br>. Não é preciso clicar em Publish no Lovable.

1. Edite no Lovable (o commit chega à `main`) ou crie uma branch aqui (`feat/...`, `fix/...`, `docs/...`) e abra um pull request.
2. Cada branch ganha uma prévia na Vercel; depois do merge na `main`, a Vercel publica em produção.

Domínio `psbusiness.com.br` (DNS no Registro.br, apontado para a Vercel): `www` redireciona para o domínio principal; os subdomínios das empresas (ex.: `libertare.psbusiness.com.br`) redirecionam para o site de cada empresa, por regras de rota no projeto da Vercel.

Cuidados:

- Não renomeie, mova nem apague este repositório sem testar a sincronização depois (uma edição no Lovable deve gerar commit aqui, e um commit aqui deve chegar ao Lovable).
- Evite editar ao mesmo tempo no Lovable e no GitHub.
- Não apague `wrangler.jsonc`: a publicação do Lovable lê esse arquivo (nome do worker e data de compatibilidade).
- Não altere `vite.config.ts` nem `bun.lockb` sem validar o build e a publicação no Lovable.

## Documentação

- [`docs/DIAGNOSTICO.md`](docs/DIAGNOSTICO.md) — diagnóstico de novembro/2026, com a situação de cada ponto em dezembro/2026.
- [`roadmap.md`](roadmap.md) — validações já realizadas.
