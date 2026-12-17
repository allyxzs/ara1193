# ARA 1193 · Apoio de Relações Saudáveis

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1193 Apoio de Relações Saudáveis](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1193" width="96" align="left">

**Cuide do seu jardim de apoio — quem ouve, quem ajuda, quem você
chama às 3 da manhã, e quais canteiros estão vazios. Calculado
localmente, em privado.**

O ARA 1193 organiza sua rede de apoio como um jardim com cinco
canteiros, um por papel: **ouvir**, **ajuda prática**, **conselho**,
**companhia** e **emergência**. Descreva as pessoas da sua vida — os
papéis que cada uma pode ocupar, quão disponível ela parece (0–5) e
há quantos dias vocês se falaram — e ele devolve a cobertura por
papel (0–100), canteiros vazios ou ralos (lacunas), check-ins
vencidos ordenados pelo tempo sem regar cada laço, e um índice de
cobertura único. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página do jardim de apoio com os cinco canteiros](assets/print.png)

## Escopo honesto — leia isto primeiro

Isto é um **organizador de rede de apoio, não é terapia**. Não
substitui profissional qualificado nem serviços de emergência, e
não julga se uma relação é saudável — só conta os papéis, a
disponibilidade e a recência que *você* descreve. Em situações de
violência, abuso ou risco, procure ajuda profissional e serviços
locais de apoio ou emergência; não dependa desta ferramenta.

## O que ele faz

- **Cobertura por papel (0–100)** — as duas pessoas mais disponíveis
  sustentam cada canteiro (a melhor conta inteira, a reserva conta
  metade), então uma pessoa sozinha chega a no máximo dois terços:
  canteiro quer reserva. Estado por canteiro: florescendo /
  crescendo / ralo / vazio.
- **Decaimento por recência** — um laço sem rega há meses conta
  menos: peso total até 14 dias, depois degraus suaves
  (0,85 / 0,65 / 0,45 / 0,30). Disponibilidade sem contato é
  semente, não planta.
- **Lacunas** — papéis com canteiro vazio ou ralo, e um aviso quando
  um papel depende de uma só pessoa (ponto único de falha).
- **Check-ins vencidos** — quem passou de 30 dias sem contato,
  ordenado do mais vencido ao menos, com urgência (começando a
  secar / vencido / muito vencido).
- **Índice de cobertura** — a média dos cinco canteiros, com o
  canteiro mais forte e o mais fraco nomeados e próximos passos
  concretos.
- **Página do jardim trilíngue** — interface completa em inglês
  (padrão), português e espanhol, seletor EN/PT/ES visível,
  preferência salva em `localStorage`. Adicione ou remova pessoas
  direto nos canteiros e o jardim recalcula na hora pela API local.

![Cobertura por papel, gerada pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1193 demo --lang pt
ARA 1193 Apoio de Relações Saudáveis — demo (pessoas fictícias) (2026-12-17)
Pessoas: 8 · papéis cobertos: 4/5 · Índice de cobertura: 55.93/100

Canteiros (cobertura por papel):
  listen     cobertura     84  strong  Maya, Ana, June
  practical  cobertura  70.33  strong  Leo, Ravi, Priya
  advice     cobertura  38.67  thin    Ana, Tom
  company    cobertura  86.67  strong  Maya, Sam, Ravi
  emergency  cobertura      0  gap     —

Lacunas para cuidar: advice, emergency
Check-ins vencidos: 3
  [high] Tom — 95 dias desde o contato (advice)
  [medium] Priya — 65 dias desde o contato (practical)
  [low] Ana — 40 dias desde o contato (advice, listen)
```

O jardim da demo tem o canteiro de emergência vazio de propósito: a
detecção de lacunas e a lista de check-ins têm algo honesto para
mostrar. Os relatórios também falam inglês e espanhol:
`./bin/ara1193 demo --lang es`.

Analise sua própria rede a partir de um JSON (veja
`exemplo/rede.json`):

```console
$ ./bin/ara1193 analyze exemplo/rede.json --lang pt
$ ./bin/ara1193 analyze minha-rede.json --json
```

Entrada: um array de pessoas, ou `{"people":[...]}` (os invólucros
`pessoas`/`personas` também funcionam). Cada pessoa: `name`, `roles`
(subconjunto de `listen` / `practical` / `advice` / `company` /
`emergency` — nomes em português e espanhol como `ouvir`, `prático`,
`compañía` são aceitos), `availability` (0–5), `daysSinceContact`
(≥ 0). Os campos `papeis`, `disponibilidade` e `diasDesdeContato`
também são aceitos.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação.

```console
$ ./bin/ara1193 --version
$ ./bin/ara1193 demo --lang pt
$ ./bin/ara1193 serve        # jardim em http://127.0.0.1:11930/
$ make test                  # node --test tests/*.test.ts
$ make check                 # testes + diff do gráfico determinístico + demo + exemplo
```

## API local (só 127.0.0.1:11930)

| Rota | O quê |
|---|---|
| `GET /` | Página do jardim trilíngue (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1193","porta":11930}` |
| `GET /api/demo` | A análise da demo fictícia em JSON |
| `POST /api/analyze` | Analisa `{"people":[...]}` (também `/api/analisar`, `/api/analizar`) |

O servidor escuta só em `127.0.0.1:11930`. Sua rede — nomes,
papéis, disponibilidade — nunca sai da máquina; não há conta, nem
telemetria, nem requisição externa de qualquer tipo.

## Testes

```console
$ make test
```

Os testes do núcleo cobrem a matemática de cobertura, o teto de
dois terços para uma pessoa só, o decaimento por recência, lacunas,
apelidos PT/ES, validação e o gráfico determinístico; os do
servidor cobrem o contrato de health, demo, análise e caminhos de
erro; os de i18n garantem chaves idênticas nos dicionários
EN/PT/ES, o seletor + `localStorage` + inglês padrão, a ressalva
nos três idiomas e os três READMEs interligados.

## Privacidade e limites

- Local e privado por desenho: só biblioteca padrão, zero
  dependências, servidor só em loopback.
- Os números são tão honestos quanto o que você digita.
  Disponibilidade é a sua percepção, não uma medida do cuidado de
  ninguém.
- Não avalia qualidade de relação, não diagnostica nada e não
  substitui terapia, profissional qualificado nem serviços de
  emergência. Em violência, abuso ou risco, procure ajuda
  profissional e serviços locais.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
