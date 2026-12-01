# Instruções para agentes

## Visão do projeto

Este repositório contém uma aplicação web construída com Next.js e React. A página atual é uma saudação em português para amantes do café da manhã, com conteúdo e estilos no diretório `app/`. O README descreve o projeto como uma implementação de um clone do TabNews com agentes de IA, mas essa funcionalidade ainda não está presente no código atual.

## Estrutura

- `app/page.js`: conteúdo da página inicial.
- `app/layout.js`: layout raiz e metadados da aplicação.
- `app/globals.css`: estilos globais.
- `package.json`: dependências e comandos do projeto.

## Desenvolvimento

- Use `npm run dev` para iniciar o servidor de desenvolvimento.
- Use `npm run build` para gerar a versão de produção.
- Use `npm run start` para servir a versão de produção já compilada.
- O projeto usa Next.js 16 e React 19. Prefira os padrões do App Router já usados em `app/`.

## Diretrizes de alteração

- Mantenha a interface e os textos em português do Brasil, salvo solicitação diferente.
- Preserve acessibilidade básica: HTML semântico, texto alternativo apropriado e atributos ARIA apenas quando necessários.
- Mantenha estilos globais em `app/globals.css` e metadados/documento em `app/layout.js`.
- Não adicione dependências sem necessidade; explique a razão quando uma nova dependência for importante.
- Não afirme que funcionalidades estão implementadas sem confirmar sua presença no código.
