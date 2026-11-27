
//  1. MODO CLARO / ESCURO
const btnTema = document.getElementById("btnTema");

// Se o usuário já escolheu o modo escuro antes, aplica de novo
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
  let tamanhoFonte = 16;

  // Abre e fecha o painel
  btnAcess.addEventListener("click", function () {
    painel.hidden = !painel.hidden;
    btnAcess.setAttribute("aria-expanded", !painel.hidden);
  });

  function mudarFonte(valor) {
    tamanhoFonte = valor;
    document.documentElement.style.setProperty("--tamanho-fonte", tamanhoFonte + "px");
  }

  document.getElementById("aumentarFonte").addEventListener("click", function () {
    if (tamanhoFonte < 24) mudarFonte(tamanhoFonte + 2);
  });
  document.getElementById("diminuirFonte").addEventListener("click", function () {
    if (tamanhoFonte > 12) mudarFonte(tamanhoFonte - 2);
  });
  document.getElementById("altoContraste").addEventListener("click", function () {
    document.body.classList.toggle("contraste");
  });
  document.getElementById("resetar").addEventListener("click", function () {
    mudarFonte(16);
    document.body.classList.remove("contraste", "escuro");
    btnTema.textContent = "🌙";
    localStorage.setItem("tema", "claro");
  });
}

// ---------- 3. CARROSSEL ----------
const slides = document.querySelectorAll(".slide");
if (slides.length > 0) {
  const bolinhas = document.getElementById("bolinhas");
  let atual = 0;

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
    // O % faz voltar ao primeiro depois do último
    atual = (numero + slides.length) % slides.length;
    slides[atual].classList.add("ativo");
    bolinhas.children[atual].classList.add("ativa");
  }

  document.getElementById("proximo").addEventListener("click", function () { mostrarSlide(atual + 1); });
  document.getElementById("anterior").addEventListener("click", function () { mostrarSlide(atual - 1); });

  mostrarSlide(0);
  // Troca sozinho a cada 5 segundos
  setInterval(function () { mostrarSlide(atual + 1); }, 5000);
}

// ---------- 4. RECEITAS (CARTÕES + PESQUISA + ABAS) ----------
const listaCartoes = document.getElementById("listaCartoes");
if (listaCartoes) {
  let receitas = [];
  let categoriaAtual = "todas";
  // Lista de favoritas salva no navegador (ex.: [1, 4])
  let favoritas = JSON.parse(localStorage.getItem("favoritas")) || [];

  // Busca as receitas no servidor Node.js
  fetch("/api/receitas")
    .then(function (resposta) { return resposta.json(); })
    .then(function (dados) {
      receitas = dados;
      mostrarCartoes();
    })
    .catch(function () {
      listaCartoes.innerHTML = "<p>Erro ao carregar receitas. O servidor está ligado? (npm start)</p>";
    });

  function mostrarCartoes() {
    const texto = document.getElementById("pesquisa").value.toLowerCase();

    // Filtra pela categoria e pelo texto digitado
    const filtradas = receitas.filter(function (r) {
      let passaCategoria = categoriaAtual === "todas" || r.categorias.includes(categoriaAtual);
      if (categoriaAtual === "favoritas") passaCategoria = favoritas.includes(r.id);
      const passaTexto = r.nome.toLowerCase().includes(texto);
      return passaCategoria && passaTexto;
    });

    listaCartoes.innerHTML = "";
    filtradas.forEach(function (r) {
      listaCartoes.innerHTML += `
        <article class="cartao">
          <img src="${r.imagem}" alt="Ilustração de ${r.nome}">
          <div class="cartao-corpo">
            <span class="etiqueta">${r.categorias[0]}</span>
            <h3>${r.nome}</h3>
            <p>⏱️ ${r.tempo}</p>
            <div class="cartao-acoes">
              <button class="botao" onclick="abrirModal(${r.id})">Ver ingredientes</button>
              <button class="favorito" onclick="favoritar(${r.id})"
                aria-pressed="${favoritas.includes(r.id)}" aria-label="Favoritar ${r.nome}">
                ${favoritas.includes(r.id) ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        </article>`;
    });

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
  document.querySelectorAll(".aba").forEach(function (aba) {
    aba.addEventListener("click", function () {
      document.querySelectorAll(".aba").forEach(function (a) {
        a.classList.remove("ativa");
        a.setAttribute("aria-selected", "false");
      });
      aba.classList.add("ativa");
      aba.setAttribute("aria-selected", "true");
      categoriaAtual = aba.dataset.categoria;
      mostrarCartoes();
    });
  });

  // ---------- 5. MODAL ----------
  const modal = document.getElementById("modal");

  window.abrirModal = function (id) {
    const r = receitas.find(function (item) { return item.id === id; });
    document.getElementById("modalTitulo").textContent = r.nome;
    document.getElementById("modalTempo").textContent = "⏱️ Tempo de preparo: " + r.tempo;
    document.getElementById("modalIngredientes").innerHTML =
      r.ingredientes.map(function (i) { return "<li>" + i + "</li>"; }).join("");
    modal.hidden = false;
    document.getElementById("fecharModal").focus();
  };

  function fecharModal() { modal.hidden = true; }
  document.getElementById("fecharModal").addEventListener("click", fecharModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) fecharModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharModal(); });
}

// ---------- 5b. ABAS DA RECEITA DA SEMANA ----------
// Cada aba tem data-painel com o id do painel que ela mostra.
document.querySelectorAll(".aba-semana").forEach(function (aba) {
  aba.addEventListener("click", function () {
    // esconde todos os painéis e desmarca todas as abas
    document.querySelectorAll(".painel-semana").forEach(function (p) { p.hidden = true; });
    document.querySelectorAll(".aba-semana").forEach(function (a) {
      a.classList.remove("ativa");
      a.setAttribute("aria-selected", "false");
    });
    // mostra só o painel da aba clicada
    document.getElementById(aba.dataset.painel).hidden = false;
    aba.classList.add("ativa");
    aba.setAttribute("aria-selected", "true");
  });
});

// ---------- 6. FORMULÁRIO DE CONTATO ----------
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

    // Validação simples
    if (!dados.nome || !dados.email.includes("@") || !dados.mensagem) {
      aviso.textContent = "⚠️ Preencha todos os campos com um e-mail válido.";
      return;
    }

    // Envia para o servidor Node.js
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
      .catch(function () { aviso.textContent = "❌ Erro ao enviar. Tente novamente."; });
  });
}

// ---------- 7. LOGIN ----------
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    const aviso = document.getElementById("avisoLogin");
    const dados = {
      usuario: document.getElementById("usuario").value.trim(),
      senha: document.getElementById("senha").value
    };

    fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    })
      .then(function (resposta) { return resposta.json(); })
      .then(function (resultado) {
        aviso.textContent = resultado.ok ? "✅ " + resultado.mensagem : "❌ " + resultado.mensagem;
        if (resultado.ok) {
          setTimeout(function () { window.location.href = "index.html"; }, 1500);
        }
      });
  });
}
