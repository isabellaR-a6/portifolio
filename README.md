# Portfólio de Isabella Radael

Portfólio pessoal de Isabella Radael, desenvolvedora de sistemas em formação no SENAI A. Jacob Lafer, em Santo André (SP), com foco em Inteligência Artificial.

**Site ao vivo:** https://isabella-radael.netlify.app

O site é estático, feito com HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build.

## O que tem no site

- **Carrossel 3D de projetos**: passa sozinho, com fundo que muda conforme o projeto, painel com números, tecnologias e links. Também dá para navegar pelas setas, pelo teclado, arrastando ou tocando, e há um botão de pausa.
- **Órbita de tecnologias**: as tecnologias giram em volta do centro e mostram uma descrição ao passar o mouse ou tocar.
- **Terminal interativo**: o visitante digita comandos como `help`, `whoami`, `foco`, `skills`, `projetos` e `abrir hobbit` e o portfólio responde.
- **Rede neural interativa** no cartão de foco atual: as bolinhas reagem ao mouse.
- **Tema claro e escuro**, com a escolha salva no navegador.
- **Layout responsivo**: a seção de projetos foi pensada para caber em uma única tela, no computador e no celular.
- **Acessibilidade**: navegação por teclado, link para pular ao conteúdo, rótulos para leitores de tela e controle para pausar a passagem automática.

## Projetos apresentados

| Projeto | Tipo | Tecnologias | Código |
| --- | --- | --- | --- |
| VSC Serviços Automotivos | Site institucional de um cliente real (vscauto.com.br) | HTML, CSS, JavaScript, Netlify, Google Analytics | Repositório privado |
| Lumière Décor | TCC do SENAI, em equipe de seis pessoas | Figma, HTML, CSS, JavaScript, PHP, SCRUM | [Lumiere_Decor](https://github.com/isabellaR-a6/Lumiere_Decor) |
| Prada | Reprodução de layout, meu primeiro site | HTML, CSS, Figma | [Atividade_Prada](https://github.com/isabellaR-a6/Atividade_Prada) |
| A Toca do Hobbit | Experiência temática de Programação Web | HTML, CSS, JavaScript, Sketchfab | [Atividade_Hobbit](https://github.com/isabellaR-a6/Atividade_Hobbit) |
| Vale do Girassol | Jogo RPG numa fazenda | Python, pygame, pygbag, GitHub Actions | Sem link público |

O projeto da Prada é um estudo de front-end, sem fins comerciais. A marca e as imagens da Prada pertencem aos seus respectivos donos.

## Tecnologias usadas

- HTML5 semântico
- CSS3 com variáveis, grid, flexbox, animações e tema claro e escuro
- JavaScript puro, com Web Animations API, IntersectionObserver e SVG
- Fontes do Google Fonts: Inter, Space Grotesk e JetBrains Mono
- Publicação no Netlify

## Estrutura de pastas

```
portfolio-isabella/
  index.html        estrutura da página
  style.css         estilos, temas e animações
  script.js         interações, dados dos projetos e terminal
  netlify.toml      configuração de publicação
  assets/
    isabella.jpg    foto do retrato
    projetos/       imagens dos projetos e fundos do carrossel
```

## Como rodar no computador

Basta abrir o arquivo `index.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 8000
```

Depois acesse http://localhost:8000.

## Como personalizar

Tudo o que muda com frequência fica no começo do arquivo `script.js`.

- **Links, e-mail e foto**: edite o objeto `CONFIG` (campos `email`, `github`, `linkedin`, `instagram` e `foto`).
- **Projetos**: edite a lista `PROJETOS`. Cada projeto tem título, textos, números, tecnologias e imagem. Use `gh` para o link do repositório e `priv: true` para mostrar o aviso de repositório privado. O campo `site` mostra o selo de projeto real com o endereço.
- **Imagens dos projetos**: salve em `assets/projetos/` com proporção 16:9 (por exemplo 1600 x 900). Cada projeto usa uma imagem principal e uma versão pequena e desfocada para o fundo do carrossel.
- **Cor de destaque**: troque `--accent` e `--accent2` no início do `style.css`.

## Publicação

O site está publicado no Netlify. Como é estático, basta arrastar a pasta para o Netlify Drop ou usar a linha de comando:

```bash
netlify deploy --prod --dir=.
```

O arquivo `netlify.toml` já define a pasta de publicação e o cache dos arquivos.

## Contato

- E-mail: isabellaradael04@gmail.com
- LinkedIn: https://www.linkedin.com/in/isabella-radael16
- GitHub: https://github.com/isabellaR-a6
- Instagram: https://instagram.com/isaradael
