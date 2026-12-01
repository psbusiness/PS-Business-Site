# PS Business — Site

Site institucional do **PS Business Group**, grupo empresarial binacional (Brasil · Paraguai) com 10 empresas em setores estratégicos.

- Site publicado: <https://psbusiness.lovable.app>
- Projeto no Lovable: "PS Business Group - Site" (editor: <https://lovable.dev/projects/94ff9dc7-6b12-4682-a9ca-e83a082fc580>)

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | TanStack Start + TanStack Router (React 19) |
| Estilo | Tailwind CSS 4 + shadcn/ui |
| Animação | framer-motion |
| Validação | Zod |
| Build | Vite 7 (configuração `@lovable.dev/vite-tanstack-config`) |
| Medição | Google Analytics 4 com Consent Mode v2 |
| Contato | Google Forms (envio direto do formulário do site) |

## Como rodar localmente

Requisitos: Node 20.19+ ou 22.12+ (exigência do Vite 7) e npm ou bun.

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run lint     # ESLint
npm run format   # Prettier
```

O projeto não exige variáveis de ambiente.

## Estrutura

```
src/
  routes/        páginas (home em index.tsx; privacidade, termos e aviso-legal)
  components/    cabeçalho, rodapé, cartão de empresa, banner de cookies, etc.
  components/ui/ componentes shadcn/ui
  data/          companies.ts — as 10 empresas do grupo (nome, setor, descrição, site, logo)
  i18n/          traduções PT / ES / EN (index.tsx = PT e ES, en.ts = EN)
  assets/        logos das empresas e imagens do site
public/          favicon, robots.txt, sitemap.xml, llms.txt
docs/            diagnóstico e anotações do projeto
roadmap.md       validações já feitas e limitações conhecidas
AGENTS.md        orientações de arquitetura lidas pelo agente do Lovable
```

## Tarefas comuns

**Adicionar ou editar uma empresa** — edite `src/data/companies.ts`. Cada empresa tem textos em PT, ES e EN e um logo em `src/assets/logos/`.

**Editar textos do site** — os textos ficam nos dicionários em `src/i18n/` (PT e ES em `index.tsx`, EN em `en.ts`). Toda chave nova precisa existir nos três idiomas. O português é o idioma padrão.

**Formulário de contato** — o envio está em `src/routes/index.tsx` (`GFORM_ACTION` e `GFORM_ENTRY`). Usa o formulário do Google "Contato" (campos Nome, E-mail e Mensagem). O envio usa `no-cors`, então o site não consegue saber se o Google recebeu a mensagem: confirme os envios na planilha de respostas do formulário.

**Analytics e cookies** — `src/components/Analytics.tsx` (GA4, Consent Mode v2, consentimento negado por padrão) e `src/components/CookieBanner.tsx`.

## Fluxo de trabalho: GitHub + Lovable

O Lovable sincroniza nos dois sentidos com a branch `main` deste repositório.

1. Crie uma branch a partir da `main` (`feat/...`, `fix/...`, `docs/...`).
2. Faça as alterações e abra um pull request preenchendo o modelo.
3. Depois do merge na `main`, o Lovable recebe as mudanças.
4. Publique pelo Lovable (botão **Publish**).

Cuidados:

- Não renomeie, mova nem apague este repositório sem testar a sincronização depois (uma edição no Lovable deve gerar commit aqui, e um commit aqui deve chegar ao Lovable).
- Evite editar ao mesmo tempo no Lovable e no GitHub.
- Não altere `vite.config.ts`, `wrangler.jsonc` nem os lockfiles sem validar o build e a publicação no Lovable.

## Documentação

- [`docs/DIAGNOSTICO.md`](docs/DIAGNOSTICO.md) — diagnóstico geral do projeto (novembro/2026) e lista de melhorias por prioridade.
- [`roadmap.md`](roadmap.md) — validações já realizadas.
