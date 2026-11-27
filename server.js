// =========================================
// TEMPERO VERDE - Servidor em Node.js
// Usa só módulos que já vêm com o Node (http, fs, path).
// Para rodar: node server.js  (ou npm start)
// Depois abra: http://localhost:3000
// =========================================

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORTA = 3000;
const PASTA_PUBLICA = path.join(__dirname, "public");

// Lista de receitas (funciona como um "banco de dados" simples)
const receitas = [
  { id: 1, nome: "Bolo de cenoura", tempo: "50 min", categorias: ["doce", "vegetariano"], imagem: "img/bolo.svg",
    ingredientes: ["3 cenouras", "3 ovos", "1 xícara de óleo", "2 xícaras de açúcar", "2 xícaras de farinha", "1 colher de fermento"] },
  { id: 2, nome: "Salada tropical", tempo: "15 min", categorias: ["salgado", "vegetariano"], imagem: "img/salada.svg",
    ingredientes: ["Alface", "Manga em cubos", "Tomate-cereja", "Azeite", "Sal e limão"] },
  { id: 3, nome: "Lasanha à bolonhesa", tempo: "1h 10min", categorias: ["salgado"], imagem: "img/lasanha.svg",
    ingredientes: ["Massa de lasanha", "500 g de carne moída", "Molho de tomate", "Queijo e presunto", "Molho branco"] },
  { id: 4, nome: "Brigadeiro", tempo: "20 min", categorias: ["doce", "vegetariano"], imagem: "img/brigadeiro.svg",
    ingredientes: ["1 lata de leite condensado", "1 colher de manteiga", "3 colheres de chocolate em pó", "Granulado"] },
  { id: 5, nome: "Sopa de legumes", tempo: "40 min", categorias: ["salgado", "vegetariano"], imagem: "img/sopa.svg",
    ingredientes: ["Batata", "Cenoura", "Abobrinha", "Cebola e alho", "Caldo de legumes"] },
  { id: 6, nome: "Panqueca de banana", tempo: "15 min", categorias: ["doce", "vegetariano"], imagem: "img/panqueca.svg",
    ingredientes: ["1 banana madura", "2 ovos", "3 colheres de aveia", "Canela a gosto"] }
];

// Tipos de arquivo que o servidor sabe entregar
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

// Função que responde em formato JSON
function enviarJSON(res, status, dados) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(dados));
}

// Função que lê o corpo de um POST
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

  // ----- ROTA 2: formulário de contato -----
  if (req.url === "/api/contato" && req.method === "POST") {
    return lerCorpo(req, function (dados) {
      if (!dados || !dados.nome || !dados.email || !dados.mensagem) {
        return enviarJSON(res, 400, { mensagem: "Dados incompletos." });
      }
      // Salva a mensagem no arquivo mensagens.json
      const arquivo = path.join(__dirname, "mensagens.json");
      let mensagens = [];
      if (fs.existsSync(arquivo)) mensagens = JSON.parse(fs.readFileSync(arquivo, "utf-8"));
      mensagens.push({ ...dados, data: new Date().toLocaleString("pt-BR") });
      fs.writeFileSync(arquivo, JSON.stringify(mensagens, null, 2));
      console.log("Nova mensagem de " + dados.nome);
      enviarJSON(res, 200, { mensagem: "Obrigado, " + dados.nome + "! Mensagem recebida." });
    });
  }

  // ----- ROTA 3: login (usuário de teste) -----
  if (req.url === "/api/login" && req.method === "POST") {
    return lerCorpo(req, function (dados) {
      if (dados && dados.usuario === "aluno@email.com" && dados.senha === "1234") {
        enviarJSON(res, 200, { ok: true, mensagem: "Login realizado! Redirecionando..." });
      } else {
        enviarJSON(res, 401, { ok: false, mensagem: "E-mail ou senha incorretos." });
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
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Página não encontrada");
    }
    const tipo = tipos[path.extname(arquivo)] || "text/plain";
    res.writeHead(200, { "Content-Type": tipo });
    res.end(conteudo);
  });
});

servidor.listen(PORTA, function () {
  console.log("🌿 Tempero Verde rodando em http://localhost:" + PORTA);
});
