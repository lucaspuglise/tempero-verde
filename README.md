# 🌿 Tempero Verde — Site de Receitas

Projeto Final de **Desenvolvimento de Interfaces 2/2026** — Prof. Dr. Felipe Batista da Silva
**Versão 2 (intermediária)**

## Sobre o site
O Tempero Verde é um site de receitas simples para o dia a dia. O usuário pode pesquisar receitas pelo nome, filtrar por categoria (doces, salgados, vegetarianos), ver os ingredientes, ler dicas de cozinha e enviar sugestões pelo formulário de contato.

## Tecnologias
- **HTML5**: estrutura das páginas (`index.html` e `login.html`)
- **CSS3**: visual, variáveis de cor, modo escuro, responsividade (`style.css`)
- **JavaScript**: carrossel, pesquisa, abas, modal, acessibilidade, formulários (`script.js`)
- **Node.js**: servidor que entrega o site e responde às rotas da API (`server.js`), sem bibliotecas externas

## Como rodar
1. Instale o Node.js (https://nodejs.org)
2. Abra o terminal na pasta do projeto
3. Rode: `npm start` (ou `node server.js`)
4. Acesse: http://localhost:3000

Login de teste: `aluno@email.com` / senha `1234`

## Estrutura de pastas
```
tempero-verde/
├── server.js          → servidor Node.js
├── package.json       → configuração do projeto
├── README.md          → esta documentação
└── public/
    ├── index.html     → página principal
    ├── login.html     → página de login
    ├── style.css      → estilos
    ├── script.js      → interatividade
    └── img/           → imagens do carrossel e dos cartões
```

## Elementos pedidos e onde estão
| Requisito | Onde |
|---|---|
| Cartões | Cartões de receitas (`#receitas`) |
| Abas de pesquisa | Campo de busca + abas de categoria |
| Contato com formulário | Seção `#contato` (salva em `mensagens.json`) |
| Carrossel de imagens | Topo da página, troca a cada 5 s, setas e bolinhas |
| Imagens | Carrossel e cartões (`public/img`) |
| Cartões explicativos | Seção "Dicas de cozinha" |
| Modo escuro/claro | Botão 🌙/☀️ no cabeçalho (fica salvo no navegador) |
| Rodapé | Rodapé completo com 4 colunas e borda ondulada |
| Abas extras | "Receita da semana" com abas Ingredientes / Modo de preparo / Dica |
| Galeria de imagens | Seção "Da nossa cozinha" (grade com a 1ª imagem maior) |
| Favoritas | Botão ❤️ nos cartões, salvo no `localStorage`, com aba própria |
| Página de login | `login.html` |
| Aba de acessibilidade | Botão ♿ no canto: aumentar/diminuir fonte, alto contraste |

## Passo a passo da construção
1. **Estrutura (HTML)**: criei o `index.html` com cabeçalho, carrossel, seção de receitas, dicas, contato e rodapé, usando tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`).
2. **Paleta de cores**: escolhi verde e bege e guardei as cores em variáveis CSS (`:root`). Assim o modo escuro só troca os valores das variáveis.
3. **Estilo (CSS)**: usei Flexbox no cabeçalho e Grid nos cartões (`auto-fill` deixa responsivo sozinho).
4. **Carrossel (JS)**: só o slide com a classe `ativo` aparece. As setas mudam o índice, e o `%` faz voltar ao início.
5. **Pesquisa e abas (JS)**: as receitas vêm do servidor (`fetch("/api/receitas")`) e são filtradas pelo texto e pela categoria com `filter()`.
6. **Modal**: ao clicar em "Ver ingredientes" abre uma janela; fecha no ✕, clicando fora ou com a tecla Esc.
7. **Modo escuro**: o botão coloca/tira a classe `escuro` no `body` e salva a escolha no `localStorage`.
8. **Acessibilidade**: painel que muda a variável `--tamanho-fonte` e ativa a classe `contraste`.
9. **Servidor (Node.js)**: com o módulo `http` criei 3 rotas: `GET /api/receitas`, `POST /api/contato` e `POST /api/login`. O resto das URLs entrega os arquivos da pasta `public`.
10. **Login**: a página envia e-mail e senha para o servidor, que confere com o usuário de teste.

## Identidade visual: "caderno de receitas"
- Títulos escritos à mão (fonte **Caveat**) e texto em **Nunito**, que é fácil de ler.
- Cartões de receita parecem **fichas presas com fita adesiva**, com linhas de caderno feitas com `repeating-linear-gradient`.
- Dicas parecem **bilhetes com alfinete**, como os da porta da geladeira.
- O carrossel parece uma foto colada, levemente torta (`rotate`).
- Os detalhes decorativos (fita, alfinete, borda ondulada) são feitos com `::before` no CSS, sem imagens extras.
- Cores: verde manjericão `#23452D`, bege papel `#EFE6D2`, kraft `#D9C7A3`, mostarda `#C98A1B` e verde folha `#5E8F62`.

## Acessibilidade (WCAG 2.1)
- Contraste do texto: verde `#23452D` sobre bege `#EFE6D2` ≈ **8,6:1** (AAA). Botões: texto claro no verde ≈ **10,5:1**. Selos: texto escuro na mostarda ≈ **5,1:1** (AA). Modo escuro: `#9CCBA2` sobre `#17221B` ≈ **9:1**.
- `prefers-reduced-motion`: desliga animações para quem pede menos movimento.
- `alt` em todas as imagens; `label` em todos os campos.
- Link "Pular para o conteúdo" e foco visível para quem usa teclado.
- `aria-label`, `aria-live` (avisos lidos por leitores de tela) e `aria-expanded`.
- Fonte ajustável e modo alto contraste.

## Versões (GitHub)
- **v1 – inicial**: estrutura HTML e CSS básico
- **v2 – intermediária (esta)**: carrossel, pesquisa, abas, modo escuro, acessibilidade, login e servidor Node.js
- **v3 – final**: (próxima entrega)
