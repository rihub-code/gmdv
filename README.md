# Site do GMDV — Nogueira's lab (ESALQ/USP)

Laboratório de Genética Molecular do Desenvolvimento Vegetal. Site estático em português e inglês, publicado pelo GitHub Pages com HTTPS.

No ar em: https://rihub-code.github.io/gmdv/

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `conteudo.js` | **O que muda com frequência**: publicações recentes, projetos, lista de publicações, equipe, notícias e parceiros. |
| `index.html` | Estrutura, visual e os textos fixos (pesquisa, sobre o laboratório, contato). |
| `logo.png` | Logo do laboratório. |

## Atualizar o site

1. Abra `conteudo.js` no GitHub e clique no lápis (**Edit this file**).
2. Edite e clique em **Commit changes**. O site se atualiza em 1–2 minutos.

Exemplos:

```js
// nova publicação (na lista "publicacoes"; a ordem por ano é automática)
['2026', 'Título do artigo', 'Revista vol(n):páginas', 'https://doi.org/...'],

// membro da equipe (na lista "equipe"; com a lista vazia a seção não aparece)
{ nome: 'Maria Souza', funcao: { pt: 'doutoranda', en: 'PhD student' }, lattes: 'http://lattes.cnpq.br/...' },

// notícia (na lista "noticias")
{ titulo: 'Título da matéria', fonte: 'Jornal', link: 'https://...' },
```

Cuidados: textos entre aspas simples, vírgula entre os itens. Se a página ficar em branco depois de uma edição, quase sempre falta uma vírgula ou aspa — use **History** para comparar ou desfazer.

## Acesso para outras pessoas

**Settings → Collaborators → Add people**.

## Domínio próprio (opcional)

Em **Settings → Pages → Custom domain**. Para um endereço da USP (ex.: `gmdv.esalq.usp.br`), peça à STI da ESALQ um registro `CNAME` apontando para `rihub-code.github.io`.
