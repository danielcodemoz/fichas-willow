# AGENTS.md — repositório de SITE NOVO (*.danielpro.dev)

Este repositório foi criado a partir de `danielcodemoz/site-template`. É um **site novo e estático**.
O Daniel autoriza-te a construir e **publicar** este site do início ao fim, sem pedir aprovação.

## Como se publica (não tens acesso ao servidor e não precisas)
1. Em `danielpro-site.json` põe o subdomínio: `{"subdominio": "<nome>"}` → `https://<nome>.danielpro.dev`.
   - Regra do nome: `^[a-z][a-z0-9-]{1,30}$`, sem hífen no fim. `mudar-isto` é ignorado.
   - Não podes usar nomes de sites que já existem (ex.: www, api, admin, willow, educare, simlab, portfolio, test...).
     Se o nome for recusado, o site não aparece: escolhe outro nome num novo PR.
   - Depois de publicado, **não mudes o subdomínio** (mudar não cria um segundo site).
2. Site estático (HTML/CSS/JS). `index.html` na raiz **ou** faz o build e faz commit de `dist/` com `dist/index.html`
   (se existir `dist/index.html`, é `dist/` que vai para o ar). Sem PHP, sem servidor, sem base de dados.
3. Abre o PR num ramo `codex/...` para `main`. O workflow `auto-merge-codex` faz squash-merge sozinho
   (também se o PR estiver em rascunho). Não alteres nem apagues esse workflow.
4. O servidor detecta o repo e publica: o **primeiro** site aparece em ~2–5 minutos (cria HTTPS), as actualizações em ~1–3 minutos.
5. Verifica: `curl -sI https://<nome>.danielpro.dev` e `curl -s https://<nome>.danielpro.dev | head`.
   Se ainda mostrar "em breve" ou não resolver, espera 2 minutos e volta a verificar (até ~10 minutos).

## Regras
- O repo tem de continuar **público** (o servidor só lê repos públicos).
- Não ponhas no git: `.exe`, `.zip`, `.msi`, `.apk`, vídeos, ficheiros grandes, `.env`, chaves, palavras-passe ou tokens.
- Downloads grandes: links para ficheiros públicos (ex.: assets de uma GitHub Release de um repo público). Não tens acesso ao servidor.
- Links relativos ou absolutos ao próprio site; sem links partidos; funciona no telemóvel e no computador.
- Não mexas em nenhum outro repositório nem em nenhum outro site. Não faças force push.
- Língua por defeito: português de Moçambique.

## Sites estáticos que já existem (fora deste template)
- Sites antigos de fora do template (ex.: speeddisc, folderx, youtubedownloader) publicam-se com `sudo -n dots-static-register` no servidor (só o Dots, via `ssh contabo-codex`): regista-se uma vez (`dots-static-register <nome> --repo danielcodemoz/<repo> --target /var/www/<pasta> [--subdir <pasta>] --preserve download/ --dry-run`, depois sem `--dry-run`) e a seguir cada merge em `main` vai para o ar em ~2 min; manual: `sudo -n dots-deploy <nome> [commit]` / `sudo -n dots-rollback <nome>`. Recusa sites de produção. **Não é preciso para repos criados a partir deste template.**

## Reportar no fim
Link do site, último commit publicado (`git rev-parse --short HEAD` em main), URL do PR, páginas/secções,
o que verificaste (saída do curl) e o que ficou por fazer.

## Handoff (estado actual)
- **Fichas Willow** = gerador de fichas de trabalho de Computing (7.º–9.º ano, Willow International): site estático em `index.html` + `js/` + `css/`, banco de perguntas em `data/` (JSON por ano/tópico, `data/index.json` é o manifesto). **Interface em português (Moçambique) por omissão**, com botão PT/EN (escolha guardada em `localStorage`); textos em `js/i18n.js`. A ficha impressa/chave de respostas e o banco de perguntas continuam em inglês (de propósito).
- Testes: `npm test` (valida o banco com `tests/validate-bank.js` e a lógica com `tests/generator.test.js`; sem dependências). Correr antes de cada PR.
- Para acrescentar perguntas/tópicos: ver «Adding questions» no `README.md`. Ramos `claude/...` → PR; o merge em `main` publica em fichas-willow.danielpro.dev (só o Daniel faz merge).

## Estado / Próximos passos
**Estado (ramo `claude/pt-mz-ui`, PR por rever pelo Daniel):**
- `<html lang="pt-MZ">` e título/descrição em português; o JS ajusta `lang`, título e meta conforme o idioma escolhido (PT por omissão, EN opcional).
- Novo `js/i18n.js` (dicionários `pt`/`en`, `t()`); `index.html` usa `data-i18n*`. Nomes dos temas traduzidos por `id` no seletor; a ficha impressa mantém o título inglês do banco.
- `js/generator.js`: só acrescentado `noteInfo` (versão estruturada de `notes`) para traduzir avisos; lógica, sementes e chave de respostas inalteradas. A renderização da ficha do aluno continua sem respostas (testado em `tests/i18n.test.js`).
- `npm test` inclui `tests/i18n.test.js` (chaves PT/EN iguais, `lang` não fixo em `en`, strings PT presentes, ficha sem respostas).

**Próximos passos (sugestões, nada feito):**
1. Decidir se a ficha impressa e a chave devem também ter versão em português (exige banco de perguntas PT; hoje só a interface é traduzida).
2. Rever termos (ex.: «7.º ano» vs «7.ª classe», «pontos», «ligação» vs «link») com o Daniel.
3. Possível problema antigo (não alterado): com dificuldade ≠ «Mista», os valores por omissão podem exceder o máximo disponível e a validação nativa do formulário bloqueia «Gerar ficha» até se baixarem os números.
