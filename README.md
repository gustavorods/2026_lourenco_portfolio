# Portfólio — Lourenço Costa

Portfólio profissional do Lourenço Alvite Ferreira da Costa, estudante de Nutrição e técnico em Edificações. Feito de presente para um amigo, pra ele ter um site simples e organizado pra apresentar sua trajetória, formação e experiências.

## Sobre o projeto

Site de página única (single page) com as seções:

- **Hero** — foto de perfil, nome, cargo/objetivo, botões de contato e download do currículo
- **Sobre** — objetivo profissional
- **Formação** — histórico educacional
- **Habilidades** — competências técnicas
- **Experiência** — experiências profissionais
- **Projetos** — projetos e trabalhos desenvolvidos
- **Contato** — e-mail, telefone e WhatsApp

## Tecnologias

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Oxlint](https://oxc.rs/) para linting
- CSS puro (sem framework de UI)

## Rodando localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Scripts disponíveis

| Comando           | Descrição                              |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento    |
| `npm run build`   | Gera a build de produção em `dist/`     |
| `npm run preview` | Serve a build de produção localmente    |
| `npm run lint`    | Roda o linter (Oxlint)                  |

## Estrutura

```
src/
  assets/        # imagens (foto de perfil, etc.)
  components/    # componentes de cada seção do site
  data.js        # dados pessoais, formação, experiências, projetos etc.
  App.jsx        # composição das seções
public/
  favicon.svg    # ícone da aba
  curriculo-lourenco-costa.pdf  # currículo para download
```

Para atualizar as informações exibidas no site (nome, formação, experiências, projetos etc.), basta editar `src/data.js`.

## Deploy

Site estático, pronto para deploy em serviços como Render, Vercel ou Netlify:

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
