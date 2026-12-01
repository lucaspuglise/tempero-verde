# 🌿 Tempero Verde — O caderno de receitas da nossa cozinha

Projeto Final de **Desenvolvimento de Interfaces 2/2026** — Prof. Dr. Felipe Batista da Silva
Aluno: **Lucas Puglise de Carvalho** — RA 22603235
**Versão 3 (final)**

## Sobre o site
O Tempero Verde é um site de receitas caseiras. O usuário pesquisa receitas pelo nome **ou por um ingrediente que tem em casa**, filtra por categoria, abre a receita completa (foto, ingredientes e **modo de preparo**), salva as favoritas, lê dicas de cozinha e manda sugestões pelo formulário de contato.

## Tecnologias
- **HTML5**: estrutura das páginas (`index.html` e `login.html`)
- **CSS3**: visual, variáveis de cor, modo escuro, alto contraste e responsividade (`style.css`), sem framework
- **JavaScript**: carrossel, pesquisa, abas, modal, favoritas, acessibilidade, formulários e login (`script.js`)
- **Node.js**: servidor que entrega o site e responde às rotas da API (`server.js`), sem bibliotecas externas

## Como rodar
1. Instale o Node.js (https://nodejs.org)
2. Abra o terminal na pasta do projeto
3. Rode `npm start` (ou `node server.js`)
4. Acesse http://localhost:3000

> Não use o Live Server: as receitas, o contato e o login dependem do servidor Node.js.
> As fotos vêm da internet (Wikimedia Commons). Sem internet aparece uma imagem reserva.

Login de teste: `aluno@email.com` / senha `1234`

## Estrutura de pastas
```
tempero-verde/
├── server.js          → servidor Node.js (receitas, contato, login)
├── package.json       → configuração do projeto (npm start)
├── README.md          → esta documentação
└── public/
    ├── index.html     → página principal
    ├── login.html     → página de login
    ├── style.css      → estilos
    ├── script.js      → interatividade
    └── img/           → folha decorativa e imagem reserva
```

## Elementos pedidos e onde estão
| Requisito | Onde |
|---|---|
| Cartões | 8 cartões de receita com foto, tempo, porções e dificuldade |
| Abas de pesquisa | Busca por nome/ingrediente + abas Todas, Doces, Salgados, Vegetarianos e Favoritas |
| Contato com formulário | Seção "Mande sua receita" (salva em `mensagens.json`) |
| Carrossel de imagens | Topo da página: setas, bolinhas, troca automática e botão de pausa |
| Imagens | Fotos reais de cada prato e ingrediente (Wikimedia Commons) |
| Cartões explicativos | "Dicas de cozinha" em forma de bilhetes |
| Modo escuro/claro | Botão 🌙/☀️ no cabeçalho (fica salvo) |
| Rodapé | 4 colunas, links de categoria, redes sociais e créditos das fotos |
| Página de login | `login.html`; depois de entrar aparece "Olá, Aluno!" e o botão Sair |
| Aba de acessibilidade | Botão ♿: aumentar/diminuir fonte, alto contraste, restaurar (fica salvo) |
| Modo de preparo | Em todas as receitas (janela "Ver receita") e na Receita da semana |

## Passo a passo da construção
1. **Estrutura (HTML):** cabeçalho, capa com carrossel, receitas, receita da semana, galeria, dicas, contato e rodapé, com tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`).
2. **Paleta:** verde manjericão, bege papel, kraft e mostarda em variáveis CSS (`:root`). O modo escuro e o alto contraste só trocam o valor dessas variáveis.
3. **Layout (CSS):** Flexbox no cabeçalho; Grid nos cartões, galeria, modal e rodapé; `@media` para celular.
4. **Identidade "caderno de receitas":** títulos à mão (Caveat), fichas com fita adesiva (`::before`), bilhetes com alfinete, linhas de caderno (`repeating-linear-gradient`) e fichas tortas (`rotate`).
5. **Dados (Node.js):** as 8 receitas ficam num array no `server.js` (nome, foto, tempo, porções, dificuldade, ingredientes e preparo) e são entregues pela rota `GET /api/receitas`.
6. **Cartões (JS):** o `fetch` busca as receitas e o `filter()` aplica a aba e o texto digitado (procurando no nome e nos ingredientes).
7. **Modal:** "Ver receita" abre a foto, os ingredientes e o modo de preparo. Fecha no ✕, clicando fora ou com Esc, e o foco volta para o botão.
8. **Favoritas:** lista de ids salva no `localStorage`.
9. **Carrossel:** só o slide com a classe `ativo` aparece; `%` faz voltar ao início; `setInterval` troca a cada 5 s; botão de pausa.
10. **Contato e login:** `fetch` com `POST`; o servidor valida e responde em JSON. O login salva o nome no `localStorage` para a saudação.
11. **Fotos:** endereços do Wikimedia Commons (`Special:FilePath`). Se uma foto falhar, o JS troca por `img/reserva.svg`.

## Acessibilidade (WCAG 2.1)
- Contraste: verde `#23452D` sobre bege `#EFE6D2` ≈ **8,6:1** (AAA); texto dos botões ≈ **10,5:1**; texto na mostarda ≈ **5,1:1** (AA); modo escuro ≈ **9:1**.
- `alt` descritivo em todas as fotos e `label` em todos os campos.
- Link "Pular para o conteúdo", foco visível, navegação por teclado, Esc fecha o modal e o foco volta ao botão.
- `aria-live` (avisos e contador de receitas), `aria-pressed` (favoritas), `aria-expanded` (painel).
- Botão para pausar o carrossel (critério 2.2.2) e `prefers-reduced-motion`.
- Fonte ajustável e alto contraste, salvos no navegador.

## Créditos das fotos
Todas do Wikimedia Commons, com licença livre (Creative Commons ou domínio público). Autor e licença de cada uma estão na página do arquivo em `https://commons.wikimedia.org/wiki/File:<nome>`:
Pao_de_queijo.jpg · Greek_salad.jpg · Lasagne_-_stonesoup.jpg · BrigadeiroBrazil.jpg · Asparagus_soup_(spargelsuppe).jpg · PancakesWithSyrup.jpg · Creme_Caramel.jpg · Caprese_salad_in_hk.jpg · Salad_platter.jpg · Bright_red_tomato_and_cross_section02.jpg · Lemon_-_whole_and_split.jpg · Olivesfromjordan.jpg · Red_capsicum_and_cross_section.jpg · Capsicum_-_red_chili_chilli_-_piment_rouge_-_roter_Chili_01.jpg · Banana-Single.jpg

## Versões (GitHub)
- **v1 – inicial:** estrutura HTML e CSS básico
- **v2 – intermediária:** carrossel, pesquisa, abas, modo escuro, acessibilidade, login, servidor Node.js e visual "caderno de receitas"
- **v3 – final (esta):** fotos reais, modo de preparo em todas as receitas, busca por ingrediente, contador de resultados, porções e dificuldade, pausa no carrossel, saudação após o login, preferências de acessibilidade salvas, créditos das fotos e correções de acessibilidade
