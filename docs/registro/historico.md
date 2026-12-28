# Histórico de mudanças

Entradas mais novas no topo. Formato e regras em [`README.md`](README.md#como-registrar-uma-mudança-vale-para-codex-e-claude).

## 2026-12-27 — Agenda de 28/12 a 02/01
- Quem: Claude
- Onde: branch `claude/project-thread-kckc3y` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda de segunda 28/12 a sábado 02/01/2027, na ordem enviada pelo Vinícius (`weekStart: '2026-12-27'`; domingo 27/12 e sexta 01/01, Ano-Novo, em `closedDays`). Nomes casados: Gisele → Giselle Skarlet, Dr. Marcelo → Marcelo Amaral, Dra Ilka → Ilka Gominho, Milena → Milena Carvalho, Joceana → Joceane Ramos, Dr. Eduardo → Eduardo Bastos, Louise → Louise Torres, Layane → Layane Barros, Itala → Ítala Freire, Ermita → Ermita Galdina, Silvana → Silvania de Melo, Ludmila → Ludmila Magalhães, Carolina → Carolline Carvalho, Elouisa → Eloisa Mello. No hero: Ilka (28/12) e Louise (29/12). `heroDoctorIds` não mudou. De 30/12 a 02/01 nenhum médico do hero atende, então aparece a fachada. Como a semana vira o ano, o ano ao lado do período passou a mostrar "2026/27" (antes mostraria só 2026).
- Arquivos: `app/agenda/schedule.ts`, `app/agenda/WeeklySchedule.tsx`.

## 2026-12-22 — Cadastro de Thalline, Rodrigo Fonseca e Dra. Milena Carvalho
- Quem: Claude
- Onde: branch `claude/project-thread-ugpeqq` (PR) — aguardando aprovação do Vinícius. Saiu do branch da agenda 21-26/12 (PR #43) e inclui esse commit.
- O que mudou: três profissionais novos no cadastro, ativos na área de profissionais, com foto recortada das artes da TV enviadas pelo Vinícius (fundo azul removido com rembg `birefnet-portrait`; a arte é pequena, então as fotos têm cerca de 300 px). Áreas: Thalline — Furo Humanizado; Rodrigo Fonseca — Psicólogo; Dra. Milena Carvalho — Fisioterapeuta. Bio curta escrita a partir da área. Milena entrou na quinta 24/12 da agenda.
- Arquivos: `app/agenda/agenda-professionals.ts`, `app/agenda/photo-framing.ts`, `app/agenda/schedule.ts`, `public/profissionais/agenda/{thalline,rodrigo-fonseca,milena-carvalho}.webp`.

## 2026-12-21 — Agenda de 21 a 26/12
- Quem: Claude
- Onde: branch `claude/project-thread-yz2puy` (PR) — aguardando aprovação do Vinícius. Inclui o commit da semana 14-19/12 (PR #42, não mergeado).
- O que mudou: agenda de segunda 21/12 a sábado 26/12, na ordem enviada pelo Vinícius (`weekStart: '2026-12-20'`; domingo 20/12 e sexta 25/12, Natal, em `closedDays`). Milena (quinta 24/12) ficou de fora por não ter cadastro. Nomes casados: Silvinha/Silvana → Silvania de Melo, Fabio → Fábio Lisandro, Layane → Layane Barros, Ermita → Ermita Galdina, Bruna → Bruna Bastos, Alexandre → Alexandre Torres, Carolina → Carolline Carvalho. No hero: Alexandre (21/12) e Ademy (23/12); nos outros dias aparecem os próximos médicos da lista. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-12-11 — Agenda de 14 a 19/12
- Quem: Claude
- Onde: branch `claude/project-thread-slwb40` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de segunda 14/12 a sábado 19/12, na ordem enviada pelo Vinícius (`weekStart: '2026-12-13'`, domingo 13/12 em `closedDays` porque não veio na lista). Thaline, Rodrigo e Milena (segunda 14/12; Milena também na quinta 17/12) ficaram de fora por não terem cadastro. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala/Ítala → Ítala Freire, Ariely → Dra. Arielly Ferraz, Reinaldo → Dr. Reynaldo Lahitte Martinez, Viviane → Dra. Vivianne Araújo, Dr Alexandre (sábado) → Dr. Alexandre Torres, Mamografia → card Mamografia. No hero: Ilka (14/12), Louise (15/12), Alexandre (16, 17 e 19/12), Luiz Cláudio e Dhiego (17/12); 18/12 mostra a fachada. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-12-06 — Agenda de 06 a 12/12
- Quem: Claude
- Onde: branch `claude/project-thread-4um819` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de domingo 06/12 a sábado 12/12, na ordem enviada pelo Vinícius (`weekStart: '2026-12-06'`). Terça 08/12 é feriado (`closedDays`). Thaline, Rodrigo e Milena (segunda 07/12; Milena também na quinta 10/12) ficaram de fora por não terem cadastro. Nomes casados com o cadastro: Joceana/Joceane → Joceane Ramos, Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Ítala → Ítala Freire, Bruna → Dra. Bruna Bastos, Fabio → Dr. Fábio Lisandro, Caio → Dr. Caio Alves, Ademy → Dr. Ademy Landim, Ariely → Dra. Arielly Ferraz, Cleobenysson → Dr. Cleobenysson Cruz, Samuel → MT. Samuel Caetano. No hero: Alexandre (09 e 10/12) e Ademy (10/12); de 06 a 08/12 aparecem os próximos; 11 e 12/12 mostram a fachada. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-11-29 — Correções da verificação do site
- Quem: Claude
- Onde: branch `claude/project-thread-n1w0ge` (PR) — aguardando aprovação do Vinícius.
- O que mudou: (1) o CSP de `index.html` passou a liberar `https://static.cloudflareinsights.com` (script) e `https://cloudflareinsights.com` (envio), para o Cloudflare Web Analytics voltar a registrar visitas; antes o script era bloqueado. (2) Domingo 29/11 entrou em `closedDays` e aparece "Sem atendimento neste dia", como nos domingos das semanas anteriores. (3) Endereços inexistentes passam a responder 404 com a página `public/404.html` (`not_found_handling: "404-page"` no `wrangler.jsonc`); antes abriam a página inicial com status 200. A página 404 usa links absolutos para `clinicasaolucas.app.br`, então também serve na cópia do GitHub Pages.
- Arquivos: `index.html`, `app/agenda/schedule.ts`, `wrangler.jsonc`, `public/404.html`.

## 2026-11-28 — Agenda de 30/11 a 05/12
- Quem: Claude
- Onde: branch `claude/project-thread-v5iq0g` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de segunda 30/11 a sábado 05/12, na ordem enviada pelo Vinícius (`weekStart: '2026-11-29'`; domingo 29/11 sem lista, aparece "a confirmar"). "INOVAR" (segunda a sexta) virou o novo cadastro `inovar` ("Laboratório Inovar", Coleta de exames, foto do card de Exames Laboratoriais, `inactive`). Thalinne, Rodrigo e Milena Carvalho (segunda 30/11; Milena também na quinta 03/12) ficaram de fora por não terem cadastro. Nomes casados com o cadastro: Ilka → Ilka Gominho, Robson → Robson Oliveira, Karina → Karina Hirose, Viviane → Vivianne Araújo, Renata → Renata Filgueira, Flora → Flora Carolina (sexta), Carolina → Carolline Carvalho (sábado, como nas semanas anteriores), Samuel → MT. Samuel Caetano, Edilma → Edilma Carvalho. No hero: Ilka (30/11), Robson e Louise (01/12), Alexandre (02 e 03/12), Louise (04/12); no sábado 05/12 aparecem os próximos. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`, `app/agenda/agenda-professionals.ts`.

## 2026-11-14 — Agenda de 16 a 22/11
- Quem: Claude
- Onde: branch `claude/project-thread-344bbo` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de segunda 16/11 a domingo 22/11, na ordem enviada pelo Vinícius. A semana começa na segunda (`weekStart: '2026-11-16'`) para incluir o domingo 22/11. A terça veio escrita "17/08" e foi lida como 17/11. Sexta 20/11 é feriado (`closedDays`). Thaline, Rodrigo e Milena (segunda 16/11; Milena também na quinta 19/11) ficaram de fora por não terem cadastro. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala/Ítala → Ítala Freire, Joceana → Joceane Ramos, Ilka → Dra. Ilka Gominho, Caio → Dr. Caio Alves, Eduardo → Dr. Eduardo Bastos, Samuel → MT. Samuel Caetano. No hero: Ilka (16/11), Louise (17 e 21/11), Alexandre (18 e 19/11) e Ademy (19/11); no dia 20 e no domingo 22 aparecem os próximos. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-11-09 — Agenda de 08 a 14/11
- Quem: Claude
- Onde: branch `claude/project-thread-sl6osb` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de domingo 08/11 a sábado 14/11, na ordem enviada pelo Vinícius. Thaline, Rodrigo e Milena (segunda 09/11) ficaram de fora por não terem cadastro. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala/Ítala → Ítala Freire, Joceana → Joceane Ramos, Fábio → Dr. Fábio Lisandro, Ariely → Dra. Arielly Ferraz, Diego → Dr. Dhiego Ramalho, Marcelo → Dr. Marcelo Amaral, Bruna → Dra. Bruna Bastos. No hero: Louise (10/11), Alexandre (11 e 12/11), Ademy (11/11) e Dhiego (12/11); em 09, 13 e 14/11 aparecem os próximos. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-10-31 — Agenda de 03 a 07/11
- Quem: Claude
- Onde: branch `claude/project-thread-jdpmlm` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de terça 03/11 a sábado 07/11, na ordem enviada pelo Vinícius; domingo 01/11 e segunda 02/11 (feriado) aparecem como "Sem atendimento". Na lista dele a terça veio como "02/11", tratada como 03/11. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala/Ítala → Ítala Freire, Eloisa → Dra. Eloisa Mello, Cleobenysson → Dr. Cleobenysson Cruz, Samuel → MT. Samuel Caetano. No hero: Louise (03 e 07/11) e Alexandre (04/11); em 01 e 02/11 aparecem os próximos. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-10-24 — Agenda de 26 a 31/10
- Quem: Claude
- Onde: branch `claude/project-thread-d4eu8w` (PR) — aguardando aprovação do Vinícius.
- O que mudou: agenda da semana de segunda 26/10 a sábado 31/10, na ordem enviada pelo Vinícius; domingo 25/10 aparece como "Sem atendimento". Na lista dele a quarta veio como "28/09", tratada como 28/10. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala → Ítala Freire, Viviane → Dra. Vivianne Araújo, Arielly → Dra. Arielly Ferraz, Renata → Dra. Renata Filgueira, Fábio → Dr. Fábio Lisandro. No hero: Ilka (26/10), Louise (27 e 31/10), Alexandre (28/10) e Luiz Cláudio (29/10); em 25/10 aparecem os próximos. `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-10-18 — Agenda de 18 a 24/10
- Quem: Claude
- Onde: branch `claude/project-thread-se3i42` PR #33 — publicado com aprovação do Vinícius.
- O que mudou: agenda da semana de domingo 18/10 a sábado 24/10, na ordem enviada pelo Vinícius. Nomes casados com o cadastro: Joceana → Joceane Ramos, Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Caroline → Carolline Carvalho, Itala → Ítala Freire, Eduardo → Dr. Eduardo Bastos. "Mamografia" (segunda 19/10) usa o card de exame `mamografia` cadastrado no PR #32. No hero: Louise (20 e 24/10), Alexandre (21, 22 e 23/10) e Ademy (22/10); em 18 e 19/10 aparecem os próximos (Louise, Alexandre, Ademy). `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.
- Ombro do Dr. Alexandre (pedido do Vinícius em 18/10): o recorte tinha um degrau no ombro esquerdo, com o fundo aparecendo entre a gola e o tubo do estetoscópio. A linha do ombro foi refeita em curva contínua, preenchida com o branco do jaleco, e o estetoscópio passou a ficar sobre o jaleco. A foto da agenda é a mesma imagem reduzida. Arquivos: `public/profissionais/hero/alexandre-torres.webp`, `public/profissionais/agenda/alexandre-torres.webp`.

## 2026-10-17 — Dr. Fábio Lisandro e cards de exames e serviços no cadastro
- Quem: Claude
- Onde: branch `claude/project-thread-txxzke` — não publicado, aguardando aprovação do Vinícius.
- O que mudou: Dr. Fábio Lisandro (Gastroenterologista e Endoscopia Digestiva Alta, dados da arte enviada) entrou no cadastro com recorte novo ampliado em 3x. Eletroencefalograma, Espirometria, Exames Laboratoriais, Mamografia e Vacine foram cadastrados como `inactive` (não aparecem em Profissionais); quando uma lista semanal citar um deles, basta usar o `id` em `schedule.ts`. A foto do MT. Samuel Caetano foi trocada por uma mais nítida. Das outras 39 fotos enviadas, nenhuma superava a do site (a nova da Dra. Giselle é um enquadramento mais fechado e foi descartada).
- Arquivos: `app/agenda/agenda-professionals.ts`, `app/agenda/photo-framing.ts`, `app/agenda/WeeklySchedule.tsx`, `app/agenda/weekly.css`, `public/profissionais/agenda/`.
- Atenção: a foto do Dr. Fábio é um busto fechado (sem a cintura), então aparece mais próxima, como Débora e Cleobenysson. Nomes longos de exames usam a classe `is-long-name` na faixa laranja da agenda. Dr. Fábio ainda não está em nenhum dia da agenda.

## 2026-10-11 — SEO local: página legível sem JavaScript, schema e metadados
- Quem: Claude
- Onde: branch `claude/happy-mccarthy-k93uhp` — não publicado, aguardando aprovação do Vinícius.
- O que mudou: correções do relatório de SEO local de 11/10 que não mexem no visual. O build passou a pré-renderizar a página (`scripts/prerender.mjs` + `app/prerender.tsx`): o `dist/index.html` sai com todo o texto visível da página e o navegador só hidrata esse HTML (`app/main.tsx`). O `index.html` ganhou título e descrição com serviço e cidade, `canonical`, Open Graph (imagem `public/og-clinica-sao-lucas.jpg`, recorte 1200 × 630 da foto da fachada que já estava no site) e o schema `MedicalClinic` em JSON-LD. Novos `public/robots.txt` e `public/sitemap.xml`. O H1 ganhou "Clínica São Lucas em Belém do São Francisco – PE" escondido na tela (só buscadores e leitores de tela). O logo do rodapé passou a carregar sob demanda, para não atrasar o JavaScript. A pedido do Vinícius, o endereço da seção Contato deixou de ser link para o Google Maps (o texto continua igual; só saiu a seta de link).
- Verificação: capturas antes × depois em 1440, 820 e 390 px (rolando a página inteira, inclusive com a fachada e com movimento reduzido) iguais, salvo o instante das animações; nenhum erro de hidratação; botões, painéis, galeria e menu funcionam igual. Com 3G lento simulado no celular, a página aparece ~0,4 s antes, o hero entra ~0,1 s antes e a maior imagem termina ~0,2 s antes.
- Arquivos: `scripts/prerender.mjs`, `app/prerender.tsx`, `app/main.tsx`, `app/page.tsx`, `app/opening.css`, `vite.static.config.ts`, `index.html`, `app/layout.tsx`, `public/robots.txt`, `public/sitemap.xml`, `public/og-clinica-sao-lucas.jpg`.
- Atenção: o primeiro render da página não pode depender da data nem do navegador (ver `01-mapa-do-projeto.md`). O schema não tem número do endereço (a clínica não tem), coordenadas nem link do Perfil da Empresa no Google: o Vinícius pediu para não levar ao Google por enquanto (ver `03-pendencias.md`).

## 2026-10-11 — Hero mostra os próximos médicos nos dias sem médico
- Quem: Claude
- Onde: PR (branch `claude/project-thread-c9jtby`) — aguardando aprovação do Vinícius.
- O que mudou: a pedido do Vinícius, quando nenhum médico de `heroDoctorIds` atende no dia, o hero mostra os que vão atender nos 7 dias seguintes, na ordem das datas e com a data do atendimento ("Dia 13/10 · Terça-feira"). A fachada só aparece se também não houver nenhum nesses 7 dias. Visual do hero sem mudança.
- Arquivos: `app/agenda/hero-doctors.ts`, `AGENTS.md`.

## 2026-10-11 — Agenda de 12 a 17/10
- Quem: Claude
- Onde: PR #26 — publicado.
- O que mudou: agenda da semana de 12 a 17/10, na ordem enviada pelo Vinícius. Domingo 11/10 e segunda 12/10 (feriado) aparecem como "Sem atendimento neste dia", e o hero mostra a fachada. Nomes casados com o cadastro: Gisele → Giselle Skarlet, Silvana → Silvania de Melo, Viviane → Vivianne Araújo, Caroline → Carolline Carvalho, Itala → Ítala Freire. Fábio (13/10) ficou fora por não ter cadastro. No hero, Louise aparece em 13/10 e Luiz Cláudio em 15/10; `heroDoctorIds` não mudou.
- Arquivos: `app/agenda/schedule.ts`.

## 2026-10-08 — Revisão para o lançamento: fotos nítidas, textos e segurança
- Quem: Claude
- Onde: branch `claude/resumo-codex-wjqp2p` (PR de revisão) — não publicado até a aprovação do Vinícius.
- O que mudou: 17 fotos da agenda, do painel e da seção Profissionais que estavam pequenas e apareciam borradas no painel foram refeitas a partir das artes da TV, com 1,8× a 2,9× mais resolução (Arielly, Bryan, Carolline, Edilma, Eloisa, Ermita, Ítala, Karina, Layane, Ludmila, Maria Paula, Nayara, Reynaldo, Silvania, Suila, Thais, Vivianne). O enquadramento é o mesmo de antes (mesma área e proporção, inclusive o espelhamento da Layane), então `photo-framing.ts` não mudou. A mancha clara ao lado do ombro da Layane saiu. A foto do Dr. Alexandre na agenda e na equipe passou a usar o recorte do hero já corrigido no PR #21, que fecha a gola atrás do pescoço.
- Textos: acentos nas áreas (Fonoaudióloga, Psicóloga, Psicóloga Clínica e Neuropsicóloga, Psicóloga Infantil, Terapeuta Ocupacional, Procedimentos Estéticos, Ultrassonografia) e o nome da cidade unificado como "Belém do São Francisco" (havia "de" e "do" misturados).
- Hero: a numeração 01/02 ganhou um fundo azul translúcido, porque sobre o jaleco branco ela sumia. No celular (até 520 px), a pedido do Vinícius, o retrato dos médicos do dia ficou bem maior (de 55–79% para 66–91% da altura do hero), sem encostar no texto: a especialidade quebra a linha (`max-width:min(25ch,44vw)`) e o link "Agendar consulta" ficou com 150 px. Conferido nos 6 médicos do hero de 320 a 520 px por medição automática de sobreposição.
- Segurança: `public/_headers` adiciona cabeçalhos de proteção (sem enquadramento em outros sites, HSTS, nosniff, permissões de câmera/microfone desligadas), cache longo para `/assets/` e `noindex` no endereço `workers.dev`. A página de comparação `/teste-bracos.html` saiu do site público.
- Arquivos: `public/profissionais/agenda/*.webp` (18), `app/agenda/agenda-professionals.ts`, `app/hero-campaigns.css`, `app/page.tsx`, `app/ClinicGallery.tsx`, `app/layout.tsx`, `index.html`, `public/_headers`.
- Atenção: os recortes usam a parte visível das artes; onde a faixa azul da arte cobre o corpo (fim da foto de Carolline, Ermita, Karina e Ludmila), a parte de baixo continua vindo da foto anterior, com transição suave. Giselle, Flora e Samuel não puderam ser melhorados (sem arte ou arte diferente da foto); Robson, Louise, Ademy e Ilka já tinham boa resolução e ficaram como estavam.

## 2026-10-08 — Retratos reconstruídos, hero e perfis da equipe
- Quem: Codex.
- Onde: PR #23, branch `codex/portrait-framing`, partindo da `main` após o PR #22 — publicado.
- O que mudou: após o Vinícius aprovar visualmente a prévia, 16 recortes com braços ou laterais cortadas passaram a usar versões reconstruídas em `public/profissionais/reconstruidos/` (3 do hero e 13 da agenda/equipe). Os originais continuam em `public/profissionais/{agenda,hero}/` para comparação e reversão. `app/asset-url.ts` escolhe as versões novas para toda a página; `app/agenda/photo-framing.ts` enquadra os novos arquivos na equipe.
- Hero: em telas grandes o retrato começa maior, diminui durante a rolagem e termina mais à direita, com espaço entre corpo e texto. Após a revisão local do Vinícius, o retrato final no computador ficou um pouco maior (23% da largura e 74% da altura no estado fechado). Tablet e celular conservam recuos próprios. Alterações em `app/HeroCampaigns.tsx` e `app/hero-campaigns.css`.
- Perfis: os 21 cadastros que não tinham `bio` receberam textos curtos e individuais, baseados apenas nas áreas, resumos e especialidades já registrados em `app/agenda/agenda-professionals.ts`. São 15 profissionais ativos e 6 inativos; todos os 39 ativos agora mostram perfil no hover, foco e painel móvel, sem mudar o estilo.
- Comparação: `/teste-bracos.html` mostrava originais e novos recortes lado a lado (retirada do site público na revisão para o lançamento; continua no histórico do git). A página principal usa as versões reconstruídas.
- Verificação: script do hero agora analisa toda a lateral da foto efetivamente servida. Codex conferiu o hero aberto e fechado no computador, além de tablet e celular; `tsc --noEmit`, ESLint, checagem dos 7 recortes do hero e build Vite passaram. Após o merge, conferiu `clinicasaolucas.app.br`: 39 cards ativos, 39 perfis, imagem reconstruída no hero, perfil móvel e nenhuma imagem quebrada na página carregada.

## 2026-10-08 — Registro compartilhado criado
- Quem: Claude
- Onde: esta pasta (`docs/registro/`) — só documentação, nada do site mudou.
- O que mudou: resumo de tudo o que foi feito de 05/10 a 08/10 para Codex e Claude trabalharem juntos.

## 2026-10-08 — Pescoço do Dr. Alexandre no hero e checagem dos recortes
- Quem: Claude
- Onde: PR #21 — publicado
- O que mudou: a remoção de fundo tinha apagado a gola do jaleco atrás do pescoço no recorte do hero; a gola foi recomposta. O build passou a conferir todos os recortes do hero (`scripts/check-hero-photos.mjs`) e o `AGENTS.md` ganhou a regra da folha de conferência.
- Arquivos: `public/profissionais/hero/alexandre-torres.webp`, `scripts/check-hero-photos.mjs`, `package.json`, `AGENTS.md`.
- Atenção: a checagem só olha os 55% de cima da foto e deixou passar Ademy, Dhiego e Ilka. A foto da agenda do Alexandre continua com o defeito. Ver `02-fotos-e-recortes.md`.

## 2026-10-08 — Lista de profissionais ativos de 08/10
- Quem: Claude
- Onde: PR #20 — publicado
- O que mudou: Débora Cordeiro, Nayara Kelly e Suila Lima voltaram à seção Profissionais; Dr. Vinícius Alves saiu (inativo). Continuam inativos: Emiliane Cruz, Gracenilda Moura, Raquel Andrade, Vinícius Aquino e Yara Marques. MT. Samuel Caetano mantido. Seção com 39 pessoas, sem separar por categoria.
- Arquivos: `app/agenda/agenda-professionals.ts`.

## 2026-10-07 — Profissionais inativos e Dr./Dra. com ponto
- Quem: Claude
- Onde: PR #17 — publicado
- O que mudou: criada a marcação `inactive: true` (tira da seção Profissionais sem apagar). Todos os "Dr"/"Dra" passaram a ter ponto (Luiz Cláudio, Reynaldo, Ariane, Ermita).
- Arquivos: `app/agenda/agenda-professionals.ts`, `app/agenda/schedule.ts`, `app/page.tsx`.

## 2026-10-07 — Odontologia: destaque dos dentistas
- Quem: Claude
- Onde: PRs #15, #16, #18 e #19 — publicados
- O que mudou: CRO, nome e área num bloco próprio em destaque (#15). Os cards com moldura (#16) foram **retirados a pedido** (#18): os dentistas voltaram a ficar direto no fundo, com a placa laranja do nome embaixo e brilho na placa selecionada. Fotos limitadas à largura da placa; a da Dra. Isadora teve as laterais suavizadas (#19).
- Arquivos: `app/DentistrySection.tsx`, `app/dentistry.css`, `public/dentistry/`.
- Atenção: o Vinícius pediu para mexer só no bloco de identidade do dentista, nada mais na seção.

## 2026-10-07 — Centralizar a seção Profissionais
- Quem: Claude
- Onde: PR #13 — publicado
- O que mudou: todos centralizados pelo rosto, na mesma altura do cartão; bordas cortadas das fotos originais se dissolvem.
- Arquivos: `app/agenda/photo-framing.ts`, `app/portrait-framing.css`, `app/page.tsx`.

## 2026-10-07 — Enquadramento padronizado da cintura para cima
- Quem: Claude
- Onde: PR #12 — publicado
- O que mudou: seção Profissionais, Odontologia, hero, cards da agenda e painel seguem o mesmo padrão. Recortes da agenda refeitos nos próprios arquivos; margens transparentes aparadas; fotos do hero apoiadas na base.
- Arquivos: `public/profissionais/agenda/`, `public/profissionais/hero/`, `public/dentistry/`, `app/agenda/photo-framing.ts`, `app/portrait-framing.css`.

## 2026-10-07 — Novo visual da agenda e quadro "+N"
- Quem: Claude
- Onde: PRs #11 e #14 — publicados
- O que mudou: cada profissional num card azul arredondado com o nome em caixa alta numa faixa laranja (altura igual em todos) e a especialidade fora do card, no fundo branco. O painel ao clicar mostra o retrato inteiro em fundo claro com os arcos da marca. O quadro "+N Profissionais disponíveis" segue o mesmo visual.
- Arquivos: `app/agenda/WeeklySchedule.tsx`, `app/agenda/weekly.css`, `app/agenda/ProfessionalPanel.tsx`, `app/agenda/professional-panel.css`, `construcoes.md`.

## 2026-10-06 — Painel de especialidades ao clicar na agenda
- Quem: Claude
- Onde: PR #10 — publicado
- O que mudou: clique na foto da agenda abre painel com retrato, área, apresentação, especialidades e "Agendar consulta" (WhatsApp). 21 profissionais novos cadastrados a partir das artes da TV da clínica, com fotos recortadas localmente; especialidades transcritas no campo `specialties`.
- Atenção: Dr. Caio Alves não tem especialidades na arte; Luiz Cláudio, Flora Carolina e Samuel Caetano não estavam no arquivo (painel só com área e apresentação).

## 2026-10-06 — Hero: datas, animação e fachada
- Quem: Claude
- Onde: PRs #7, #8 e #9 — publicados
- O que mudou: campanhas manuais com `date` saem sozinhas no dia seguinte (as do Dr. Marcelo Amaral e da Dra. Bruna Bastos, de 28/09, foram retiradas e a lista ficou vazia); ajuste da animação e do enquadramento das páginas diárias; nos dias sem nenhuma página o hero mostra a fachada da clínica.
- Arquivos: `app/hero-campaigns.ts`, `app/HeroCampaigns.tsx`, `app/hero-campaigns.css`, `AGENTS.md`.

## 2026-10-05/06 — Publicação na Cloudflare e domínio
- Quem: Claude e Vinícius
- Onde: PRs #5 e #6 — publicados
- O que mudou: `wrangler.jsonc` publica a pasta `dist` no Worker `clinica-sao-lucas`; domínio clinicasaolucas.app.br e www ligados ao Worker.
- Atenção: a prévia da Cloudflare nos PRs falha sempre; produção funciona.

## 2026-10-05 — Médicos do dia no hero e agenda de 05 a 10/10
- Quem: Claude
- Onde: PRs #2 e #3 — publicados
- O que mudou: o hero gera uma página por médico do dia a partir da agenda semanal, no mesmo visual das campanhas e sem indicar o cargo. Recortes do hero em alta resolução. Agenda de 04 a 10/10 (domingo sem atendimento). Dr. Luiz Cláudio incluído (#3).
- Arquivos: `app/agenda/hero-doctors.ts`, `app/agenda/schedule.ts`, `public/profissionais/hero/`, `README.md`, `AGENTS.md`.

## 2026-10-05 — Galeria do interior da clínica
- Quem: Claude
- Onde: PR #1 — publicado
- O que mudou: ambientes em cartões (2 colunas no computador, 1 no celular) com fotos nítidas e cores reais; visualizador ampliado com setas, teclado e deslizar; legenda do vídeo no topo.
- Arquivos: `app/ClinicGallery.tsx`, `app/clinic-gallery.css`.
