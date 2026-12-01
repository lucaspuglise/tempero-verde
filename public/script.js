// =========================================
// TEMPERO VERDE - script.js (versão final)
// Este arquivo é usado no index.html e no login.html.
// Cada bloco confere se o elemento existe na página antes de usar.
// =========================================

// Endereço base das fotos (Wikimedia Commons, licenças livres)
const BASE_FOTOS = "https://commons.wikimedia.org/wiki/Special:FilePath/";

function enderecoFoto(arquivo, largura) {
  return BASE_FOTOS + encodeURIComponent(arquivo) + "?width=" + largura;
}

// ---------- 0. FOTO RESERVA ----------
// Se alguma foto não carregar (ex.: sem internet), mostra uma imagem local no lugar.
document.addEventListener("error", function (e) {
  const img = e.target;
  if (img.tagName === "IMG" && !img.src.includes("img/reserva.svg")) {
    img.src = "img/reserva.svg";
  }
}, true); // "true" faz o evento ser capturado mesmo vindo das imagens

// ---------- 1. MODO CLARO / ESCURO ----------
const btnTema = document.getElementById("btnTema");

if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("escuro");
  btnTema.textContent = "☀️";
}

btnTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");
  const escuro = document.body.classList.contains("escuro");
  btnTema.textContent = escuro ? "☀️" : "🌙";
  localStorage.setItem("tema", escuro ? "escuro" : "claro");
});

// ---------- 2. ABA DE ACESSIBILIDADE ----------
const btnAcess = document.getElementById("btnAcess");
if (btnAcess) {
  const painel = document.getElementById("painelAcess");
  let tamanhoFonte = Number(localStorage.getItem("fonte")) || 16;
  mudarFonte(tamanhoFonte);
  if (localStorage.getItem("contraste") === "sim") document.body.classList.add("contraste");

  btnAcess.addEventListener("click", function () {
    painel.hidden = !painel.hidden;
    btnAcess.setAttribute("aria-expanded", !painel.hidden);
  });

  function mudarFonte(valor) {
    tamanhoFonte = valor;
    document.documentElement.style.setProperty("--tamanho-fonte", tamanhoFonte + "px");
    localStorage.setItem("fonte", tamanhoFonte);
  }

  document.getElementById("aumentarFonte").addEventListener("click", function () {
    if (tamanhoFonte < 24) mudarFonte(tamanhoFonte + 2);
  });
  document.getElementById("diminuirFonte").addEventListener("click", function () {
    if (tamanhoFonte > 12) mudarFonte(tamanhoFonte - 2);
  });
  document.getElementById("altoContraste").addEventListener("click", function () {
    document.body.classList.toggle("contraste");
    localStorage.setItem("contraste", document.body.classList.contains("contraste") ? "sim" : "nao");
  });
  document.getElementById("resetar").addEventListener("click", function () {
    mudarFonte(16);
    document.body.classList.remove("contraste", "escuro");
    btnTema.textContent = "🌙";
    localStorage.setItem("tema", "claro");
    localStorage.setItem("contraste", "nao");
  });
}

// ---------- 3. CARROSSEL ----------
const slides = document.querySelectorAll(".slide");
if (slides.length > 0) {
  const bolinhas = document.getElementById("bolinhas");
  const btnPausar = document.getElementById("pausar");
  let atual = 0;
  let pausado = false;

  // Cria uma bolinha para cada slide
  slides.forEach(function (slide, i) {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Ir para o slide " + (i + 1));
    b.addEventListener("click", function () { mostrarSlide(i); });
    bolinhas.appendChild(b);
  });

  function mostrarSlide(numero) {
    slides[atual].classList.remove("ativo");
    bolinhas.children[atual].classList.remove("ativa");
    // O % (resto da divisão) faz voltar ao primeiro depois do último
    atual = (numero + slides.length) % slides.length;
    slides[atual].classList.add("ativo");
    bolinhas.children[atual].classList.add("ativa");
  }

  document.getElementById("proximo").addEventListener("click", function () { mostrarSlide(atual + 1); });
  document.getElementById("anterior").addEventListener("click", function () { mostrarSlide(atual - 1); });

  // Botão de pausa (WCAG 2.2.2: o usuário pode parar o que se move sozinho)
  btnPausar.addEventListener("click", function () {
    pausado = !pausado;
    btnPausar.textContent = pausado ? "▶" : "⏸";
    btnPausar.setAttribute("aria-label", pausado ? "Continuar troca automática" : "Pausar troca automática de slides");
  });

  mostrarSlide(0);
  // Troca sozinho a cada 5 segundos, se não estiver pausado
  setInterval(function () {
    if (!pausado) mostrarSlide(atual + 1);
  }, 5000);
}

// ---------- 4. RECEITAS (CARTÕES + PESQUISA + ABAS + FAVORITAS) ----------
const listaCartoes = document.getElementById("listaCartoes");
if (listaCartoes) {
  let receitas = [];
  let categoriaAtual = "todas";
  let favoritas = JSON.parse(localStorage.getItem("favoritas")) || [];

  // Busca as receitas no servidor Node.js
  fetch("/api/receitas")
    .then(function (resposta) { return resposta.json(); })
    .then(function (dados) {
      receitas = dados;
      mostrarCartoes();
    })
    .catch(function () {
      listaCartoes.innerHTML = "<p>Não foi possível carregar as receitas. Ligue o servidor com <strong>npm start</strong> e abra http://localhost:3000.</p>";
    });

  function mostrarCartoes() {
    const texto = document.getElementById("pesquisa").value.toLowerCase().trim();

    const filtradas = receitas.filter(function (r) {
      // 1) filtro da aba
      let passaCategoria = categoriaAtual === "todas" || r.categorias.includes(categoriaAtual);
      if (categoriaAtual === "favoritas") passaCategoria = favoritas.includes(r.id);
      // 2) filtro do texto: procura no nome e nos ingredientes
      const ondeProcurar = (r.nome + " " + r.ingredientes.join(" ")).toLowerCase();
      const passaTexto = ondeProcurar.includes(texto);
      return passaCategoria && passaTexto;
    });

    listaCartoes.innerHTML = "";
    filtradas.forEach(function (r) {
      const favorita = favoritas.includes(r.id);
      listaCartoes.innerHTML += `
        <article class="cartao">
          <img src="${enderecoFoto(r.foto, 500)}" alt="Foto de ${r.nome}" loading="lazy">
          <div class="cartao-corpo">
            <span class="etiqueta">${r.categorias[0]}</span>
            <span class="etiqueta etiqueta-clara">${r.dificuldade}</span>
            <h3>${r.nome}</h3>
            <p>⏱️ ${r.tempo} · 🍽️ ${r.porcoes}</p>
            <div class="cartao-acoes">
              <button class="botao" onclick="abrirModal(${r.id}, this)">Ver receita</button>
              <button class="favorito" onclick="favoritar(${r.id})"
                aria-pressed="${favorita}" aria-label="Favoritar ${r.nome}">
                ${favorita ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        </article>`;
    });

    // Mostra quantas receitas apareceram (é lido pelo leitor de tela)
    document.getElementById("contador").textContent =
      filtradas.length + (filtradas.length === 1 ? " receita encontrada" : " receitas encontradas");
    document.getElementById("semResultado").hidden = filtradas.length > 0;
  }

  // Marca ou desmarca uma receita como favorita
  window.favoritar = function (id) {
    if (favoritas.includes(id)) {
      favoritas = favoritas.filter(function (f) { return f !== id; }); // remove
    } else {
      favoritas.push(id); // adiciona
    }
    localStorage.setItem("favoritas", JSON.stringify(favoritas));
    mostrarCartoes();
  };

  // Pesquisa enquanto o usuário digita
  document.getElementById("pesquisa").addEventListener("input", mostrarCartoes);

  // Troca de aba
  function escolherCategoria(categoria) {
    document.querySelectorAll(".aba").forEach(function (a) {
      const ativa = a.dataset.categoria === categoria;
      a.classList.toggle("ativa", ativa);
      a.setAttribute("aria-selected", ativa);
    });
    categoriaAtual = categoria;
    mostrarCartoes();
  }
  document.querySelectorAll(".aba").forEach(function (aba) {
    aba.addEventListener("click", function () { escolherCategoria(aba.dataset.categoria); });
  });

  // Links de categoria no rodapé também trocam a aba
  document.querySelectorAll("[data-ir-categoria]").forEach(function (link) {
    link.addEventListener("click", function () { escolherCategoria(link.dataset.irCategoria); });
  });

  // ---------- 5. MODAL COM A RECEITA COMPLETA ----------
  const modal = document.getElementById("modal");
  let botaoQueAbriu = null;

  window.abrirModal = function (id, botao) {
    const r = receitas.find(function (item) { return item.id === id; });
    botaoQueAbriu = botao;
    document.getElementById("modalFoto").src = enderecoFoto(r.foto, 700);
    document.getElementById("modalFoto").alt = "Foto de " + r.nome;
    document.getElementById("modalTitulo").textContent = r.nome;
    document.getElementById("modalInfo").textContent =
      "⏱️ " + r.tempo + " · 🍽️ " + r.porcoes + " · " + r.dificuldade;
    document.getElementById("modalIngredientes").innerHTML =
      r.ingredientes.map(function (i) { return "<li>" + i + "</li>"; }).join("");
    document.getElementById("modalPreparo").innerHTML =
      r.preparo.map(function (p) { return "<li>" + p + "</li>"; }).join("");
    modal.hidden = false;
    document.getElementById("fecharModal").focus();
  };

  function fecharModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    if (botaoQueAbriu) botaoQueAbriu.focus(); // devolve o foco para o botão (acessibilidade)
  }
  document.getElementById("fecharModal").addEventListener("click", fecharModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) fecharModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharModal(); });
}

// ---------- 6. ABAS DA RECEITA DA SEMANA ----------
document.querySelectorAll(".aba-semana").forEach(function (aba) {
  aba.addEventListener("click", function () {
    document.querySelectorAll(".painel-semana").forEach(function (p) { p.hidden = true; });
    document.querySelectorAll(".aba-semana").forEach(function (a) {
      a.classList.remove("ativa");
      a.setAttribute("aria-selected", "false");
    });
    document.getElementById(aba.dataset.painel).hidden = false;
    aba.classList.add("ativa");
    aba.setAttribute("aria-selected", "true");
  });
});

// ---------- 7. FORMULÁRIO DE CONTATO ----------
const formContato = document.getElementById("formContato");
if (formContato) {
  formContato.addEventListener("submit", function (e) {
    e.preventDefault(); // não recarrega a página
    const aviso = document.getElementById("avisoContato");
    const dados = {
      nome: document.getElementById("nome").value.trim(),
      email: document.getElementById("email").value.trim(),
      assunto: document.getElementById("assunto").value,
      mensagem: document.getElementById("mensagem").value.trim()
    };

    // Validação simples antes de enviar (heurística de Nielsen: prevenção de erros)
    if (!dados.nome || !dados.email.includes("@") || !dados.mensagem) {
      aviso.textContent = "⚠️ Preencha nome, um e-mail válido e a mensagem.";
      return;
    }

    fetch("/api/contato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    })
      .then(function (resposta) { return resposta.json(); })
      .then(function (resultado) {
        aviso.textContent = "✅ " + resultado.mensagem;
        formContato.reset();
      })
      .catch(function () { aviso.textContent = "❌ Não foi possível enviar. Confira se o servidor está ligado."; });
  });
}

// ---------- 8. LOGIN ----------
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    const aviso = document.getElementById("avisoLogin");
    const dados = {
      usuario: document.getElementById("usuario").value.trim(),
      senha: document.getElementById("senha").value
    };

    if (!dados.usuario || !dados.senha) {
      aviso.textContent = "⚠️ Digite o e-mail e a senha.";
      return;
    }

    fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    })
      .then(function (resposta) { return resposta.json(); })
      .then(function (resultado) {
        aviso.textContent = (resultado.ok ? "✅ " : "❌ ") + resultado.mensagem;
        if (resultado.ok) {
          localStorage.setItem("usuario", resultado.nome); // lembra quem entrou
          setTimeout(function () { window.location.href = "index.html"; }, 1500);
        }
      })
      .catch(function () { aviso.textContent = "❌ Não foi possível entrar. Confira se o servidor está ligado."; });
  });
}

// ---------- 9. SAUDAÇÃO NO CABEÇALHO (depois do login) ----------
const saudacao = document.getElementById("saudacao");
if (saudacao) {
  const usuario = localStorage.getItem("usuario");
  if (usuario) {
    saudacao.textContent = "Olá, " + usuario + "!";
    saudacao.hidden = false;
    document.getElementById("btnSair").hidden = false;
    document.getElementById("linkEntrar").hidden = true;
  }
  document.getElementById("btnSair").addEventListener("click", function () {
    localStorage.removeItem("usuario");
    window.location.reload();
  });
}
