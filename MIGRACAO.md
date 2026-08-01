# Inventário de migração — baluarte-content

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **21 arquivos** em 21 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `src/pages/biblioteca.js`

- `src/pages/biblioteca.js`

### `src/pages/universo.js`

- `src/pages/universo.js`

### `src/pages/projetos.js`

- `src/pages/projetos.js`

### `src/pages/memes.js`

- `src/pages/memes.js`

### `src/pages/filmes.js`

- `src/pages/filmes.js`

### `src/pages/conselho.js`

- `src/pages/conselho.js`

### `src/data/cronicas.js`

- `src/data/cronicas.js`

### `src/data/universos.js`

- `src/data/universos.js`

### `src/data/fanfic.json`

- `src/data/fanfic.json`

### `src/data/projetos.json`

- `src/data/projetos.json`

### `src/data/memes.js`

- `src/data/memes.js`

### `src/data/filmes.js`

- `src/data/filmes.js`

### `scripts/gen-fanfic-from-md.mjs`

- `scripts/gen-fanfic-from-md.mjs`

### `scripts/arcos.json`

- `scripts/arcos.json`

### `src/styles/biblioteca.css`

- `src/styles/biblioteca.css`

### `src/styles/universo.css`

- `src/styles/universo.css`

### `src/styles/projetos.css`

- `src/styles/projetos.css`

### `src/styles/memes.css`

- `src/styles/memes.css`

### `src/styles/filmes.css`

- `src/styles/filmes.css`

### `src/styles/conselho.css`

- `src/styles/conselho.css`

### `src/styles/theme-universos.css`

- `src/styles/theme-universos.css`

## Dependências declaradas

- `baluarte-core`
- `baluarte-shell`

## Domínios que dependem deste

— nenhum
