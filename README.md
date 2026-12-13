# Site do GMDV — Genética Molecular do Desenvolvimento Vegetal (ESALQ/USP)

Site estático (HTML + CSS + JavaScript) em português e inglês, publicado gratuitamente pelo GitHub Pages, com HTTPS automático.

No ar em: https://rihub-code.github.io/gmdv/

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura e visual do site. Normalmente não precisa mexer. |
| `conteudo.js` | **Todo o texto que muda**: linhas de pesquisa, notícias, equipe e história. |
| `logo.webp` | Logo do laboratório. |

## Publicar pela primeira vez (uma vez só, ~10 min)

1. Crie uma conta em https://github.com (de preferência uma conta do lab, por exemplo `gmdv-esalq`, com o e-mail institucional).
2. Clique em **New repository**. Nome sugerido: `gmdv-esalq.github.io` (se a conta for `gmdv-esalq`). Marque **Public** e crie.
3. Na página do repositório: **Add file → Upload files**, arraste os 3 arquivos (`index.html`, `conteudo.js`, `logo.webp`) e clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Source* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e salve.
5. Em 1–2 minutos o site estará em `https://gmdv-esalq.github.io` (ou `https://SEU-USUARIO.github.io/NOME-DO-REPO`).

## Atualizar o site (qualquer membro do lab)

1. Abra o repositório no GitHub e clique em `conteudo.js`.
2. Clique no lápis ✏️ (**Edit this file**).
3. Edite o texto. Cada texto tem versão em português (`pt`) e inglês (`en`). Exemplo para adicionar uma notícia, no topo da lista `noticias`:
   ```js
   { data: '2026-12', tema: { pt: 'Fruto', en: 'Fruit' },
     titulo: { pt: 'Título da notícia', en: 'News title' },
     resumo: { pt: 'Resumo curto.', en: 'Short summary.' },
     link: 'https://link-da-materia', fonte: 'Fonte' },
   ```
   Exemplo para adicionar uma pessoa em `equipe`:
   ```js
   { nome: 'Maria Souza', funcao: { pt: 'doutoranda', en: 'PhD student' } },
   ```
4. Clique em **Commit changes**. O site se atualiza sozinho em 1–2 minutos.

Cuidados: textos entre aspas simples `' '`, vírgula entre um item e outro. Se o site ficar em branco depois de uma edição, quase sempre é uma vírgula ou aspa faltando — abra o histórico (**History**) e compare, ou desfaça a última alteração.

## Dar acesso a outras pessoas

**Settings → Collaborators → Add people** e informe o usuário do GitHub da pessoa. Ela poderá editar e o histórico mostra quem mudou o quê. Para remover o acesso, é só tirar a pessoa da lista.

## Domínio próprio (opcional)

- **Domínio .com.br** (ex.: `gmdv.com.br`): registre no https://registro.br. No painel do registro.br, crie um registro `CNAME` de `www` apontando para `gmdv-esalq.github.io`. Depois, em **Settings → Pages → Custom domain**, digite `www.gmdv.com.br` e marque **Enforce HTTPS**.
- **Domínio da USP** (ex.: `gmdv.esalq.usp.br`): peça à STI da ESALQ um registro `CNAME` apontando para `gmdv-esalq.github.io` e configure o *Custom domain* do mesmo jeito.

O certificado HTTPS é emitido automaticamente pelo GitHub nos dois casos.
