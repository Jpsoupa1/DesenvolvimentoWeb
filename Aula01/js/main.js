/* =========================================================
   main.js — Lógica e interatividade do portal
   Módulos: menu, tema, contadores, tópicos, glossário,
            quiz, formulário, scroll
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenu();
  iniciarTema();
  iniciarContadores();
  iniciarTopicos();
  iniciarGlossario();
  iniciarQuiz();
  iniciarFormulario();
  iniciarScroll();

  document.getElementById("ano").textContent = new Date().getFullYear();
});

/* ---------- 1. Menu responsivo ---------- */
function iniciarMenu() {
  const botao = document.getElementById("menuBotao");
  const menu = document.getElementById("menu");

  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
  });

  // Fecha o menu ao clicar em um link (útil no celular)
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 2. Tema claro/escuro ---------- */
function iniciarTema() {
  const botao = document.getElementById("temaBotao");
  const icone = document.getElementById("temaIcone");

  const salvo = localStorage.getItem("tema");
  const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  aplicarTema(salvo || (prefereEscuro ? "escuro" : "claro"));

  botao.addEventListener("click", () => {
    const atual = document.documentElement.getAttribute("data-tema");
    aplicarTema(atual === "escuro" ? "claro" : "escuro");
  });

  function aplicarTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);
    localStorage.setItem("tema", tema);
    icone.textContent = tema === "escuro" ? "☀️" : "🌙";
  }
}

/* ---------- 3. Contadores animados do hero ---------- */
function iniciarContadores() {
  const numeros = document.querySelectorAll("[data-contador]");

  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;
      animar(entrada.target);
      obs.unobserve(entrada.target);
    });
  }, { threshold: 0.5 });

  numeros.forEach(n => observador.observe(n));

  function animar(elemento) {
    const alvo = Number(elemento.dataset.contador);
    let atual = 0;
    const passo = Math.max(1, Math.ceil(alvo / 30));

    const intervalo = setInterval(() => {
      atual += passo;
      if (atual >= alvo) {
        atual = alvo;
        clearInterval(intervalo);
      }
      elemento.textContent = atual;
    }, 40);
  }
}

/* ---------- 4. Tópicos: renderização, filtro e busca ---------- */
function iniciarTopicos() {
  const lista = document.getElementById("listaTopicos");
  const aviso = document.getElementById("semResultado");
  const busca = document.getElementById("buscaTopico");
  const filtros = document.querySelectorAll(".filtro");

  let categoriaAtual = "todos";
  let termoAtual = "";

  renderizar();

  filtros.forEach(botao => {
    botao.addEventListener("click", () => {
      filtros.forEach(b => b.classList.remove("filtro--ativo"));
      botao.classList.add("filtro--ativo");
      categoriaAtual = botao.dataset.filtro;
      renderizar();
    });
  });

  busca.addEventListener("input", () => {
    termoAtual = busca.value.trim().toLowerCase();
    renderizar();
  });

  function renderizar() {
    const visiveis = TOPICOS.filter(topico => {
      const combinaCategoria = categoriaAtual === "todos" || topico.categoria === categoriaAtual;
      const texto = (topico.titulo + " " + topico.texto).toLowerCase();
      const combinaBusca = texto.includes(termoAtual);
      return combinaCategoria && combinaBusca;
    });

    lista.innerHTML = visiveis.map(criarCard).join("");
    aviso.hidden = visiveis.length > 0;
  }

  function criarCard(topico) {
    return `
      <article class="card">
        <div class="card__icone" aria-hidden="true">${topico.icone}</div>
        <h3 class="card__titulo">${topico.titulo}</h3>
        <p class="card__texto">${topico.texto}</p>
        <div class="card__rodape">
          <span class="etiqueta">${formatarCategoria(topico.categoria)}</span>
          <span class="etiqueta etiqueta--nivel">${topico.nivel}</span>
        </div>
      </article>
    `;
  }

  function formatarCategoria(categoria) {
    const nomes = {
      fundamentos: "Fundamentos",
      programacao: "Programação",
      sistemas: "Sistemas",
      dados: "Dados"
    };
    return nomes[categoria] || categoria;
  }
}

/* ---------- 5. Glossário em acordeão ---------- */
function iniciarGlossario() {
  const container = document.getElementById("listaGlossario");

  container.innerHTML = GLOSSARIO.map((item, i) => `
    <div class="glossario__item">
      <button class="glossario__botao" aria-expanded="false" aria-controls="painel-${i}">
        <span>${item.termo}</span>
        <span class="seta" aria-hidden="true">▾</span>
      </button>
      <div class="glossario__painel" id="painel-${i}" role="region">
        <p>${item.definicao}</p>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".glossario__botao").forEach(botao => {
    botao.addEventListener("click", () => {
      const painel = document.getElementById(botao.getAttribute("aria-controls"));
      const aberto = botao.getAttribute("aria-expanded") === "true";

      // Fecha os demais (comportamento de acordeão)
      container.querySelectorAll(".glossario__botao").forEach(outro => {
        outro.setAttribute("aria-expanded", "false");
        document.getElementById(outro.getAttribute("aria-controls")).style.maxHeight = null;
      });

      if (!aberto) {
        botao.setAttribute("aria-expanded", "true");
        painel.style.maxHeight = painel.scrollHeight + "px";
      }
    });
  });
}

/* ---------- 6. Quiz ---------- */
function iniciarQuiz() {
  const caixa = document.getElementById("quizCaixa");
  const elPergunta = document.getElementById("quizPergunta");
  const elAlternativas = document.getElementById("quizAlternativas");
  const elFeedback = document.getElementById("quizFeedback");
  const elProgresso = document.getElementById("quizProgresso");
  const elBarra = document.getElementById("quizBarra");
  const btnProximo = document.getElementById("quizProximo");
  const resultado = document.getElementById("quizResultado");
  const elNota = document.getElementById("quizNota");
  const elMensagem = document.getElementById("quizMensagem");
  const btnReiniciar = document.getElementById("quizReiniciar");

  let indice = 0;
  let acertos = 0;

  mostrarPergunta();

  btnProximo.addEventListener("click", () => {
    indice++;
    if (indice < PERGUNTAS.length) {
      mostrarPergunta();
    } else {
      mostrarResultado();
    }
  });

  btnReiniciar.addEventListener("click", () => {
    indice = 0;
    acertos = 0;
    resultado.hidden = true;
    caixa.hidden = false;
    mostrarPergunta();
  });

  function mostrarPergunta() {
    const atual = PERGUNTAS[indice];

    elProgresso.textContent = `Pergunta ${indice + 1} de ${PERGUNTAS.length}`;
    elBarra.style.width = `${((indice + 1) / PERGUNTAS.length) * 100}%`;
    elPergunta.textContent = atual.pergunta;
    elFeedback.textContent = "";
    elFeedback.className = "quiz__feedback";
    btnProximo.disabled = true;
    btnProximo.textContent = indice === PERGUNTAS.length - 1 ? "Ver resultado" : "Próxima";

    elAlternativas.innerHTML = atual.alternativas
      .map((texto, i) => `<button class="alternativa" data-indice="${i}">${texto}</button>`)
      .join("");

    elAlternativas.querySelectorAll(".alternativa").forEach(botao => {
      botao.addEventListener("click", () => responder(botao, atual));
    });
  }

  function responder(botao, questao) {
    const escolhida = Number(botao.dataset.indice);
    const botoes = elAlternativas.querySelectorAll(".alternativa");

    botoes.forEach((b, i) => {
      b.disabled = true;
      if (i === questao.correta) b.classList.add("alternativa--certa");
    });

    if (escolhida === questao.correta) {
      acertos++;
      elFeedback.textContent = `Correto! ${questao.explicacao}`;
      elFeedback.classList.add("certo");
    } else {
      botao.classList.add("alternativa--errada");
      elFeedback.textContent = `Quase! ${questao.explicacao}`;
      elFeedback.classList.add("errado");
    }

    btnProximo.disabled = false;
  }

  function mostrarResultado() {
    caixa.hidden = true;
    resultado.hidden = false;
    elNota.textContent = `Você acertou ${acertos} de ${PERGUNTAS.length}`;

    if (acertos === PERGUNTAS.length) {
      elMensagem.textContent = "Perfeito! Você domina os conceitos básicos.";
    } else if (acertos >= PERGUNTAS.length / 2) {
      elMensagem.textContent = "Bom trabalho! Revise os tópicos e tente de novo.";
    } else {
      elMensagem.textContent = "Sem problemas: comece pela trilha de estudos e volte aqui depois.";
    }
  }
}

/* ---------- 7. Validação do formulário ---------- */
function iniciarFormulario() {
  const form = document.getElementById("formContato");
  const sucesso = document.getElementById("formSucesso");

  form.addEventListener("submit", evento => {
    evento.preventDefault();
    sucesso.hidden = true;

    const nome = form.nome;
    const email = form.email;
    const mensagem = form.mensagem;
    let valido = true;

    limparErros();

    if (nome.value.trim().length < 3) {
      marcarErro(nome, "Informe pelo menos 3 caracteres.");
      valido = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      marcarErro(email, "Informe um e-mail válido.");
      valido = false;
    }

    if (mensagem.value.trim().length < 10) {
      marcarErro(mensagem, "A mensagem precisa ter pelo menos 10 caracteres.");
      valido = false;
    }

    if (!valido) return;

    // Sem back-end: apenas simula o envio
    form.reset();
    sucesso.hidden = false;
    setTimeout(() => { sucesso.hidden = true; }, 5000);
  });

  function marcarErro(campo, texto) {
    campo.classList.add("invalido");
    form.querySelector(`[data-erro="${campo.name}"]`).textContent = texto;
  }

  function limparErros() {
    form.querySelectorAll(".invalido").forEach(c => c.classList.remove("invalido"));
    form.querySelectorAll(".erro").forEach(e => { e.textContent = ""; });
  }
}

/* ---------- 8. Scroll: link ativo e botão voltar ao topo ---------- */
function iniciarScroll() {
  const botaoTopo = document.getElementById("voltarTopo");
  const secoes = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".menu__lista a");

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    botaoTopo.hidden = window.scrollY < 400;
    destacarLinkAtivo();
  });

  function destacarLinkAtivo() {
    let atual = "";

    secoes.forEach(secao => {
      if (window.scrollY >= secao.offsetTop - 120) {
        atual = secao.id;
      }
    });

    links.forEach(link => {
      link.classList.toggle("ativo", link.getAttribute("href") === `#${atual}`);
    });
  }
}
