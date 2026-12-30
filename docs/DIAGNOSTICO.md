# Diagnóstico geral do projeto — PS Business Site

Data: 30/11/2026 · Base: commit `2b5fcc9` · Tipo: leitura de código (sem build, sem Lighthouse, sem teste do formulário em produção).

Não foram abertos: `termos.tsx`, `aviso-legal.tsx`, `legal-en.tsx`, `styles.css`, `LegalLayout`, `useActiveSection`. Os pontos jurídicos são alertas, não parecer.

## Situação em 25/12/2026

O texto abaixo é o diagnóstico original, de novembro. O que mudou desde então:

| Ponto | Situação |
|---|---|
| Formulário podia perder contatos | Resolvido: o servidor confirma com o Google antes de mostrar "enviada" |
| Conteúdo binacional não exibido | Resolvido; os textos que sobraram sem uso foram removidos |
| Idiomas não indexáveis | Resolvido: `/`, `/es` e `/en` com `hreflang` |
| Domínio nos metadados | Resolvido: tudo em `psbusiness.com.br` |
| Desempenho | Resolvido: WebP, fontes no próprio site, animação reduzida |
| Acessibilidade | Resolvido nos pontos citados; falta teste com leitor de tela real |
| Componentes e dependências sem uso, dois lockfiles | Resolvido |
| Imagem de compartilhamento em servidor externo | Resolvido: `public/og-image.jpg` |
| Testes automatizados | Resolvido: unitários e de ponta a ponta, na CI |
| Revisão jurídica da privacidade | **Aberto**: CNPJ, endereço, nome do encarregado e lei paraguaia citada |
| Credibilidade: números do grupo, páginas por empresa | **Aberto**: decisão de conteúdo |
| Sites das empresas | **Aberto**: 8 de 10 fora do ar; Libertare e Novus Mundi no ar |
| Nitro em versão beta | **Aberto**: é a versão que o Lovable e o TanStack Start usam |

## Visão geral

| Área | Situação |
|---|---|
| Arquitetura e código | Boa |
| Design e identidade | Boa |
| SEO | Atenção |
| Idiomas (PT/ES/EN) | Atenção |
| Formulário de contato | Crítico |
| LGPD e páginas legais | Atenção — requer revisão jurídica |
| Desempenho | Atenção (não medido) |
| Acessibilidade | Boa base, com ajustes |
| Manutenção e dependências | Atenção |

## Prioridade alta

1. **Formulário pode perder contatos sem avisar.** O envio ao Google Forms usa `no-cors`, então o site mostra "enviado" mesmo que o Google não tenha recebido (o `roadmap.md` registra que o recebimento não foi confirmado). O e-mail `contato@psbusiness.com.br` só aparece na mensagem de erro e nas páginas legais. Não há WhatsApp nem telefone.
2. **Conteúdo binacional pronto, mas não exibido.** As chaves `about.global.*`, `home.cta.*`, `contact.email`, `contact.region`, `contact.group` e `footer.location` existem em PT/ES/EN e nenhuma tela as usa. Título e JSON-LD dizem "grupo brasileiro"; o `llms.txt` diz "binacional Brasil — Paraguai".
3. **Idiomas não indexáveis.** O idioma é trocado só no navegador (SSR sempre em PT), sem URLs por idioma e sem `hreflang`.
4. **Revisão jurídica da privacidade.** A política cita a Ley 6.534/20 como lei geral de dados do Paraguai (trata de dados crediticios); não traz razão social, CNPJ, endereço nem encarregado (DPO); lista dados que o site não coleta (telefone, cargo, currículo); afirma controles (MFA, backups, monitoramento) que precisam ser verdadeiros; não nomeia Google Forms e Google Analytics; promete "gerenciar preferências" sem como reabrir o banner.
5. **Domínio.** `canonical`, `og:url`, sitemap e JSON-LD apontam para `psbusiness.lovable.app`, enquanto o e-mail usa `psbusiness.com.br`.

## Prioridade média

- **Desempenho:** imagem do hero em PNG como `background-image` (sem preload); título começa com opacidade 0 até hidratar (atrasa o LCP); imagens sem WebP/AVIF; Google Fonts bloqueante.
- **Acessibilidade:** gerenciar foco do banner de cookies; avisar que os cards abrem em nova aba; `h2` dos princípios deveria ser `h3`; textos de 9–10 px com opacidade 30–50% no rodapé provavelmente abaixo do contraste AA.
- **Espanhol inconsistente:** voseo ("Conocé", "Hablá"), tuteo ("Ingresa", "Intenta") e "usted" nos textos legais.
- **Credibilidade e conversão:** sem números do grupo, sem páginas por empresa, sem endereço; 5 cards apontam para `http://` (Liore, Stella Aurea, Horin, Vincere, White Tiger).
- **Infraestrutura:** `vite.config.ts` aponta para Vercel, mas `wrangler.jsonc` e `@cloudflare/vite-plugin` sobraram; Nitro em versão beta (`3.0.260603-beta`); dois lockfiles (`bun.lockb` e `package-lock.json`).

## Prioridade baixa

- ~45 componentes `ui/` e dependências sem uso (`recharts`, `react-query`, `react-day-picker`, etc.); só o `LanguageSwitcher` importa um deles.
- `companies.ts` duplica campos por idioma; `established` não é usado.
- Imagem de compartilhamento em storage externo e em WebP; JSON-LD sem `contactPoint` e `areaServed`.
- `page_view` inclui o `#hash` no caminho.
- Sem testes automatizados.
- Nome de pacote padrão do template (`tanstack_start_ts`).

## Pontos fortes

Consent Mode v2 com tudo negado por padrão; honeypot e validação Zod no formulário; `noopener` em links externos; `localStorage` protegido por `try/catch`; `sitemap.xml`, `robots.txt` e `llms.txt`; páginas legais em 3 idiomas; idioma persistente entre páginas; skip link e atributos `aria-*`.
