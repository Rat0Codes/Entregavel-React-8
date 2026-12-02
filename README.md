# Pokédex Studio — Projeto final

Aplicação React responsiva para explorar Pokémon, consultar dados em uma API pública e criar uma coleção de favoritos. O projeto reúne as práticas desenvolvidas nos entregáveis anteriores: componentes reutilizáveis, React Router, Context API, hooks personalizados, Tailwind CSS e consumo de API com estados de carregamento e erro.

## Acesso

- **Deploy:** `COLE_AQUI_O_LINK_DO_DEPLOY`
- **GitHub:** `COLE_AQUI_O_LINK_DO_REPOSITORIO`

## Prints de tela

Adicione nesta seção os prints reais do deploy:

| Desktop | Mobile |
| --- | --- |
| `docs/desktop.png` | `docs/mobile.png` |

Sugestão: use a ferramenta de captura do navegador em uma janela larga e em uma largura aproximada de 390px. Salve os arquivos com esses nomes dentro de `docs/`.

## Funcionalidades

- Página inicial com apresentação do projeto.
- Explorador com busca de Pokémon pela PokeAPI.
- Estados de carregamento e erro na consulta.
- Favoritos persistidos no `localStorage` através de Context API.
- Tema claro e escuro persistido no navegador.
- Navegação com React Router e página 404.
- Layout responsivo para desktop e mobile.
- Fallback de SPA configurado em `vercel.json` e `netlify.toml`, permitindo acessar rotas diretamente sem erro 404.

## Tecnologias utilizadas

- React
- Vite
- React Router DOM
- Tailwind CSS
- Context API e hooks personalizados
- PokeAPI
- Vercel ou Netlify

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar e conferir a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura principal

```text
src/
├── components/  # Layout, Header, Footer, Button e CardPokemon
├── contexts/    # Estado global de tema e favoritos
├── hooks/       # usePokemon
├── pages/       # Home, Explorador, Favoritos e NotFound
└── services/    # Integração com a PokeAPI
```

## Reflexão

Ter um projeto documentado e publicado no portfólio mostra que o desenvolvedor consegue levar uma ideia até uma aplicação acessível, e não apenas escrever trechos de código. O deploy permite que outras pessoas testem o resultado, enquanto a documentação demonstra organização, clareza e cuidado com quem vai utilizar ou avaliar o projeto.

O README costuma ser a primeira coisa que um recrutador lê porque funciona como a apresentação rápida do projeto. Em poucos minutos, ele deve explicar o que foi construído, quais tecnologias foram usadas, como executar e onde acessar a aplicação. Um README claro reduz dúvidas, facilita a avaliação técnica e transmite profissionalismo antes mesmo da leitura do código.
