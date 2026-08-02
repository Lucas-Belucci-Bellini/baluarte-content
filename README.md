# baluarte-content

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Conteúdo narrativo e de entretenimento: crônicas, universos, biblioteca, filmes, memes, jogos leves e guias de jogo.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada
foi extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito | Peso |
|---|---|---|---|
| `/biblioteca` | Biblioteca | `src/pages/biblioteca.js` | leve |
| `/universo` | Universo | `src/pages/universo.js` | leve |
| `/filmes` | Filmes | `src/pages/filmes.js` | leve |
| `/memes` | Memes | `src/pages/memes.js` | leve |
| `/jogos` | Jogos | `src/pages/jogos.js` | leve |
| `/batalha-naval` | Batalha Naval | `src/pages/batalha-naval.js` | leve |
| `/zomboid` | Project Zomboid | `src/pages/zomboid.js` | leve |
| `/zomboid-admin` | Zomboid — admin | `src/pages/zomboid-admin.js` | leve |

> `peso: pesado` = só carrega no app desktop (`window.baluarte.native`);
> na web vira teaser "abre no app". Regra do mega-plano #238.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `src/pages/biblioteca.js`
- `src/pages/universo.js`
- `src/pages/filmes.js`
- `src/pages/memes.js`
- `src/pages/jogos.js`
- `src/pages/batalha-naval.js`
- `src/pages/zomboid.js`
- `src/pages/zomboid-admin.js`
- `src/data/cronicas.js`
- `src/data/universos.js`
- `src/data/fanfic.json`
- `src/data/filmes.js`
- `src/data/memes.js`
- `src/data/jogos.js`
- `src/data/zomboid-mods.js`
- `src/data/zomboid-admin.js`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-shell`, `baluarte-data`
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
