# Portfólio de projetos

Site estático em HTML e CSS, com geração via Node.js e sem dependências externas de build.

## Estrutura

```text
src/
  template.html                 # Documento principal e metadados
  sections/                     # Cabeçalho, hero, sobre, projetos, contato e rodapé
  components/
    featured-project.html       # Layout do projeto em destaque
    project-card.js             # Renderização reutilizável dos cards
  data/
    projects.js                 # Títulos, descrições, links e artes dos projetos
  assets/images/                # Capturas reais dos sites
  styles/
    main.css                    # Entrada dos estilos
    base.css                    # Cores, tipografia e regras globais
    layout.css                  # Seções e elementos compartilhados
    projects.css                # Cards e projeto em destaque
    responsive.css              # Adaptação para tablets e celulares
scripts/
  build.js                      # Combina templates e dados, gerando dist/
package.json                    # Comandos de desenvolvimento e build
vercel.json                     # Build e diretório de publicação
```

## Executar localmente

Requer Node.js 18 ou superior e Python 3 para o servidor local.

```sh
npm run dev
```

Abra http://localhost:5173. Após editar os arquivos de `src/`, execute `npm run build` e atualize o navegador. O servidor não faz recarga automática.

## Gerar para publicação

```sh
npm run build
```

A saída está em `dist/`. Essa pasta é gerada automaticamente: edite os arquivos em `src/`. Na Vercel, `vercel.json` já define o comando e o diretório de saída.

## Atualizar o conteúdo

- Projetos e links: `src/data/projects.js`. Os campos `image` e `imageAlt` definem a captura e seu texto alternativo.
- Apresentação e contato: `src/sections/about.html`, `hero.html` e `contact.html`.
- Título e descrição da página: `src/template.html`.
- Aparência: `src/styles/`.

Os cards usam capturas reais dos projetos, armazenadas em `src/assets/images/` e copiadas para `dist/assets/` no build. As capturas mostram o estado público dos sites; o painel da academia abre na tela de login. Nome e contatos ainda precisam ser personalizados. O arquivo `src/sections/contact.html` está reservado para os contatos.

O tema usa preto e azul-marinho, com cores globais em `src/styles/base.css`. Para atualizar uma prévia, substitua o PNG correspondente em `src/assets/images/`, mantendo o nome do arquivo, e execute o build. As imagens têm proporção 3:2 (1440 × 960).
