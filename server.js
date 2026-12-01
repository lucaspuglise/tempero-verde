// =========================================
// TEMPERO VERDE - Servidor em Node.js (versão final)
// Usa só módulos que já vêm com o Node (http, fs, path).
// Para rodar: npm start   →   abrir http://localhost:3000
// =========================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORTA = 3000;
const PASTA_PUBLICA = path.join(__dirname, "public");

// ---------- "Banco de dados" de receitas ----------
// "foto" é o nome do arquivo no Wikimedia Commons (fotos com licença livre).
const receitas = [
  {
    id: 1, nome: "Pão de queijo", tempo: "45 min", porcoes: "25 unidades", dificuldade: "Fácil",
    categorias: ["salgado", "vegetariano"], foto: "Pao_de_queijo.jpg",
    ingredientes: ["500 g de polvilho azedo", "1 xícara de leite", "1/2 xícara de óleo", "2 ovos",
      "200 g de queijo meia-cura ralado", "1 colher (chá) de sal"],
    preparo: ["Ferva o leite com o óleo e o sal.", "Despeje sobre o polvilho e misture bem até escaldar.",
      "Espere amornar e junte os ovos, um de cada vez.", "Acrescente o queijo e sove até a massa ficar lisa.",
      "Faça bolinhas com as mãos untadas de óleo.", "Asse em forno a 200 °C por cerca de 25 minutos, até dourar."]
  },
  {
    id: 2, nome: "Salada grega", tempo: "15 min", porcoes: "4 porções", dificuldade: "Fácil",
    categorias: ["salgado", "vegetariano"], foto: "Greek_salad.jpg",
    ingredientes: ["3 tomates", "1 pepino", "1/2 cebola roxa", "1 pimentão verde", "Azeitonas pretas",
      "150 g de queijo feta", "Azeite, orégano e sal"],
    preparo: ["Lave bem todos os vegetais.", "Corte os tomates e o pepino em pedaços grandes.",
      "Corte a cebola e o pimentão em rodelas finas.", "Junte tudo em uma saladeira com as azeitonas.",
      "Coloque o queijo feta por cima.", "Tempere com azeite, orégano e sal na hora de servir."]
  },
  {
    id: 3, nome: "Lasanha à bolonhesa", tempo: "1h 10min", porcoes: "6 porções", dificuldade: "Média",
    categorias: ["salgado"], foto: "Lasagne_-_stonesoup.jpg",
    ingredientes: ["500 g de massa de lasanha", "500 g de carne moída", "2 xícaras de molho de tomate",
      "1 cebola e 2 dentes de alho", "300 g de queijo muçarela", "200 g de presunto", "2 xícaras de molho branco"],
    preparo: ["Refogue a cebola e o alho, junte a carne e deixe dourar.", "Acrescente o molho de tomate e cozinhe por 10 minutos.",
      "Em um refratário, faça camadas: molho, massa, presunto, queijo e molho branco.", "Repita as camadas até acabar os ingredientes.",
      "Termine com molho e queijo por cima.", "Cubra com papel-alumínio e asse a 180 °C por 30 minutos; retire o papel e gratine por mais 10."]
  },
  {
    id: 4, nome: "Brigadeiro", tempo: "20 min", porcoes: "20 unidades", dificuldade: "Fácil",
    categorias: ["doce", "vegetariano"], foto: "BrigadeiroBrazil.jpg",
    ingredientes: ["1 lata de leite condensado", "1 colher (sopa) de manteiga", "3 colheres (sopa) de chocolate em pó",
      "Chocolate granulado para enrolar"],
    preparo: ["Coloque o leite condensado, a manteiga e o chocolate em uma panela.", "Cozinhe em fogo baixo, mexendo sem parar.",
      "Quando a massa desgrudar do fundo da panela, desligue o fogo.", "Passe para um prato untado e deixe esfriar.",
      "Com as mãos untadas, faça bolinhas.", "Passe no granulado e coloque em forminhas."]
  },
  {
    id: 5, nome: "Creme de aspargos", tempo: "35 min", porcoes: "4 porções", dificuldade: "Fácil",
    categorias: ["salgado", "vegetariano"], foto: "Asparagus_soup_(spargelsuppe).jpg",
    ingredientes: ["500 g de aspargos", "1 batata média", "1 cebola", "1 litro de caldo de legumes",
      "1/2 xícara de creme de leite", "Sal e pimenta a gosto"],
    preparo: ["Corte os aspargos em pedaços e separe algumas pontas para enfeitar.", "Refogue a cebola picada em um fio de azeite.",
      "Junte os aspargos, a batata em cubos e o caldo de legumes.", "Cozinhe por 20 minutos, até a batata ficar macia.",
      "Bata tudo no liquidificador com cuidado (está quente!).", "Volte ao fogo, misture o creme de leite, acerte o sal e sirva com as pontas."]
  },
  {
    id: 6, nome: "Panquecas com mel", tempo: "20 min", porcoes: "8 panquecas", dificuldade: "Fácil",
    categorias: ["doce", "vegetariano"], foto: "PancakesWithSyrup.jpg",
    ingredientes: ["1 e 1/2 xícara de farinha de trigo", "1 xícara de leite", "1 ovo", "2 colheres (sopa) de açúcar",
      "2 colheres (sopa) de manteiga derretida", "1 colher (sopa) de fermento", "Mel para servir"],
    preparo: ["Misture a farinha, o açúcar e o fermento em uma tigela.", "Em outra tigela, bata o leite, o ovo e a manteiga.",
      "Junte as duas misturas e mexa só até incorporar.", "Aqueça uma frigideira antiaderente em fogo médio.",
      "Despeje uma concha de massa e vire quando aparecerem bolhinhas.", "Empilhe as panquecas e sirva com mel."]
  },
  {
    id: 7, nome: "Pudim de leite", tempo: "1h 30min", porcoes: "10 fatias", dificuldade: "Média",
    categorias: ["doce", "vegetariano"], foto: "Creme_Caramel.jpg",
    ingredientes: ["1 lata de leite condensado", "A mesma medida (da lata) de leite", "3 ovos", "1 xícara de açúcar (para a calda)"],
    preparo: ["Derreta o açúcar em uma panela até virar caramelo dourado.", "Espalhe o caramelo no fundo de uma forma com furo no meio.",
      "Bata no liquidificador o leite condensado, o leite e os ovos.", "Despeje a mistura na forma e cubra com papel-alumínio.",
      "Asse em banho-maria a 180 °C por cerca de 1 hora.", "Leve à geladeira por 4 horas antes de desenformar."]
  },
  {
    id: 8, nome: "Salada caprese", tempo: "10 min", porcoes: "2 porções", dificuldade: "Fácil",
    categorias: ["salgado", "vegetariano"], foto: "Caprese_salad_in_hk.jpg",
    ingredientes: ["2 tomates maduros", "200 g de muçarela de búfala", "Folhas de manjericão", "Azeite, sal e pimenta"],
    preparo: ["Corte os tomates e a muçarela em rodelas.", "Monte no prato intercalando tomate e muçarela.",
      "Coloque uma folha de manjericão entre as rodelas.", "Tempere com sal, pimenta e um fio de azeite."]
  }
];

// Tipos de arquivo que o servidor sabe entregar
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

// Responde em formato JSON
function enviarJSON(res, status, dados) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(dados));
}

// Lê o corpo de um pedido POST e transforma o texto JSON em objeto
function lerCorpo(req, callback) {
  let corpo = "";
  req.on("data", function (pedaco) { corpo += pedaco; });
  req.on("end", function () {
    try { callback(JSON.parse(corpo)); }
    catch { callback(null); }
  });
}

const servidor = http.createServer(function (req, res) {
  // ----- ROTA 1: lista de receitas -----
  if (req.url === "/api/receitas" && req.method === "GET") {
    return enviarJSON(res, 200, receitas);
  }

  // ----- ROTA 2: formulário de contato (salva em mensagens.json) -----
  if (req.url === "/api/contato" && req.method === "POST") {
    return lerCorpo(req, function (dados) {
      if (!dados || !dados.nome || !dados.email || !dados.mensagem) {
        return enviarJSON(res, 400, { mensagem: "Preencha nome, e-mail e mensagem." });
      }
      const arquivo = path.join(__dirname, "mensagens.json");
      let mensagens = [];
      if (fs.existsSync(arquivo)) mensagens = JSON.parse(fs.readFileSync(arquivo, "utf-8"));
      mensagens.push({ ...dados, data: new Date().toLocaleString("pt-BR") });
      fs.writeFileSync(arquivo, JSON.stringify(mensagens, null, 2));
      console.log("Nova mensagem de " + dados.nome);
      enviarJSON(res, 200, { mensagem: "Obrigado, " + dados.nome + "! Mensagem enviada." });
    });
  }

  // ----- ROTA 3: login (usuário de teste) -----
  if (req.url === "/api/login" && req.method === "POST") {
    return lerCorpo(req, function (dados) {
      if (dados && dados.usuario === "aluno@email.com" && dados.senha === "1234") {
        enviarJSON(res, 200, { ok: true, nome: "Aluno", mensagem: "Login realizado! Voltando para o início..." });
      } else {
        enviarJSON(res, 401, { ok: false, mensagem: "E-mail ou senha incorretos. Confira e tente de novo." });
      }
    });
  }

  // ----- ARQUIVOS DO SITE (html, css, js, imagens) -----
  const caminhoUrl = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  const arquivo = path.join(PASTA_PUBLICA, path.normalize(caminhoUrl));

  // Segurança: não deixa acessar arquivos fora da pasta public
  if (!arquivo.startsWith(PASTA_PUBLICA)) {
    res.writeHead(403); return res.end("Acesso negado");
  }

  fs.readFile(arquivo, function (erro, conteudo) {
    if (erro) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end('<h1>Página não encontrada</h1><a href="/">Voltar para o início</a>');
    }
    res.writeHead(200, { "Content-Type": tipos[path.extname(arquivo)] || "text/plain" });
    res.end(conteudo);
  });
});

servidor.listen(PORTA, function () {
  console.log("🌿 Tempero Verde rodando em http://localhost:" + PORTA);
});
