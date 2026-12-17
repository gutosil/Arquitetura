# Sabino Arquitetura

Front-end do site convertido para React com Vite.

## Requisitos

- Node.js 20 ou superior
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

O Vite exibirá o endereço local do site. As páginas disponíveis incluem
`/projetos.html`, `/escritorio.html`, `/midia.html` e `/contato.html`.
O comando de desenvolvimento abre diretamente `/projetos.html` na porta 5173.

As fotos de demonstração ficam em `public/assets/images/`. São imagens
ilustrativas de arquitetura e interiores, não necessariamente obras do Sabino.
Substitua-as por imagens autorizadas dos projetos antes de publicar o site.
Os arquivos usados são `hero.jpg`, `projeto-01.jpg` a `projeto-06.jpg`,
`sobre.jpg` e `contato.jpg`. As imagens foram obtidas no Unsplash e seguem
a [licença do Unsplash](https://unsplash.com/license).

## Build de produção

```bash
npm run build
npm run preview
```

Os arquivos de produção são gerados na pasta `dist/`.


Sabino ARQUITETURA — FRONT-END EM REACT

Como usar:
1. Instale o Node.js 20 ou superior.
2. Na pasta do projeto, execute npm install.
3. Execute npm run dev e abra o endereço local indicado pelo Vite.
4. Edite css/style.css para alterar cores, fontes, espaçamentos e layout.
5. Coloque suas imagens em public/assets/images e mantenha os nomes dos arquivos usados pelo site.

Estrutura principal:
- `html/`: páginas HTML do projeto.
- `js/`: código JavaScript/React e configuração do Vite.
- `css/`: estilos.
- `public/assets/images/`: imagens públicas.

Páginas em `html/`: index.html, projetos.html, escritorio.html, midia.html e contato.html.

As imagens são espaços reservados. Substitua os arquivos e os textos de exemplo pelo conteúdo que você tiver.
A fonte do Google Fonts depende de conexão com a internet; há fontes alternativas no CSS.
Para gerar os arquivos de produção, execute npm run build. A pasta de saída é dist/.