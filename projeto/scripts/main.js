const CHAVE_STORAGE = "devsetup_favoritos_v1";

const equipamentos = [
  {
    id: 1,
    nome: "Teclado Mecânico Compacto 75%",
    categoria: "teclado",
    preco: 420,
    imagem: "imagens/teclado.webp",
    alt: "Teclado mecânico compacto em mesa de trabalho",
    descricao: "Layout compacto que aproxima o mouse do tronco e reduz o alcance do braço."
  },
  {
    id: 2,
    nome: "Mouse Ergonómico Vertical Sem Fio",
    categoria: "mouse",
    preco: 260,
    imagem: "imagens/mouse.webp",
    alt: "Mouse ergonómico para uso prolongado no computador",
    descricao: "Favorece uma posição mais neutra do antebraço durante longas horas de código."
  },
  {
    id: 3,
    nome: "Monitor IPS 27\" Full HD com Ajuste",
    categoria: "monitor",
    preco: 1350,
    imagem: "imagens/monitor.webp",
    alt: "Monitor de 27 polegadas em estação de trabalho",
    descricao: "Boa área útil para editor de código e documentação com ajuste de inclinação."
  },
  {
    id: 4,
    nome: "Cadeira de Escritório com Apoio Lombar",
    categoria: "cadeira",
    preco: 1890,
    imagem: "imagens/cadeira.webp",
    alt: "Cadeira ergonómica com apoio lombar e braços reguláveis",
    descricao: "Suporte lombar e ajuste de altura para manter o alinhamento da coluna."
  }
];

function obterFavoritos() {
  const bruto = localStorage.getItem(CHAVE_STORAGE);
  if (!bruto) {
    return [];
  }
  const dados = JSON.parse(bruto);
  return Array.isArray(dados) ? dados : [];
}

function guardarFavoritos(listaIds) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(listaIds));
}

function alternarFavorito(idEquipamento) {
  const atuais = obterFavoritos();
  const jaExiste = atuais.some((itemId) => itemId === idEquipamento);

  let atualizados;
  if (jaExiste) {
    atualizados = atuais.filter((itemId) => itemId !== idEquipamento);
  } else {
    atualizados = [...atuais, idEquipamento];
  }

  guardarFavoritos(atualizados);
  renderizarCatalogo();
  renderizarListaSalvos();
}

function renderizarCatalogo() {
  const grade = document.querySelector("#grade-produtos");
  if (!grade) {
    return;
  }

  const selectCategoria = document.querySelector("#filtro-categoria");
  const inputPreco = document.querySelector("#filtro-preco");
  const categoriaSelecionada = selectCategoria ? selectCategoria.value : "todas";
  const precoMaximo = inputPreco ? Number(inputPreco.value) : 5000;
  const favoritos = obterFavoritos();

  const filtrados = equipamentos.filter((item) => {
    const bateCategoria = categoriaSelecionada === "todas" || item.categoria === categoriaSelecionada;
    const batePreco = Number.isNaN(precoMaximo) || item.preco <= precoMaximo;
    return bateCategoria && batePreco;
  });

  if (filtrados.length === 0) {
    grade.innerHTML = `<p>Nenhum equipamento encontrado com os filtros selecionados.</p>`;
    return;
  }

  grade.innerHTML = filtrados
    .map((item) => {
      const salvo = favoritos.some((favId) => favId === item.id);
      const textoBotao = salvo ? "Remover da Lista" : "Guardar na Lista";
      return `
        <article class="cartao">
          <img src="${item.imagem}" alt="${item.alt}" loading="lazy" width="400" height="180">
          <h3>${item.nome}</h3>
          <p>${item.descricao}</p>
          <p class="preco">R$ ${item.preco.toFixed(2)}</p>
          <button type="button" class="btn" data-id="${item.id}">${textoBotao}</button>
        </article>
      `;
    })
    .join("");

  const botoes = grade.querySelectorAll("button[data-id]");
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.getAttribute("data-id"));
      alternarFavorito(id);
    });
  });
}

function renderizarListaSalvos() {
  const destino = document.querySelector("#lista-salvos");
  const resumoHome = document.querySelector("#resumo-salvos");
  const idsSalvos = obterFavoritos();
  const itensSalvos = equipamentos.filter((item) => idsSalvos.includes(item.id));

  const totalEstimado = itensSalvos.reduce((soma, item) => soma + item.preco, 0);

  if (resumoHome) {
    if (itensSalvos.length === 0) {
      resumoHome.textContent = `Ainda não guardaste nenhum equipamento na tua lista local.`;
    } else {
      resumoHome.textContent = `Tens ${itensSalvos.length} item(ns) guardado(s) na tua lista (total estimado: R$ ${totalEstimado.toFixed(2)}).`;
    }
  }

  if (!destino) {
    return;
  }

  if (itensSalvos.length === 0) {
    destino.innerHTML = `<p>A tua lista salva está vazia. Clica em "Guardar na Lista" num equipamento acima.</p>`;
    return;
  }

  const linhas = itensSalvos
    .map((item) => `<li>${item.nome} — R$ ${item.preco.toFixed(2)}</li>`)
    .join("");

  destino.innerHTML = `
    <ul>${linhas}</ul>
    <p class="preco">Total estimado: R$ ${totalEstimado.toFixed(2)}</p>
  `;
}

function configurarMenuMobile() {
  const botaoMenu = document.querySelector("#btn-menu");
  const nav = document.querySelector("#menu-principal");

  if (!botaoMenu || !nav) {
    return;
  }

  botaoMenu.addEventListener("click", () => {
    const estaAberta = nav.classList.toggle("aberta");
    botaoMenu.setAttribute("aria-expanded", String(estaAberta));
  });
}

function configurarFiltros() {
  const selectCategoria = document.querySelector("#filtro-categoria");
  const inputPreco = document.querySelector("#filtro-preco");

  if (selectCategoria) {
    selectCategoria.addEventListener("change", renderizarCatalogo);
  }

  if (inputPreco) {
    inputPreco.addEventListener("input", renderizarCatalogo);
  }
}

function configurarFormulario() {
  const form = document.querySelector("#form-contato");
  const retorno = document.querySelector("#retorno-formulario");

  if (!form || !retorno) {
    return;
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const assunto = document.querySelector("#assunto").value;
    const mensagem = document.querySelector("#mensagem").value.trim();

    retorno.hidden = false;

    if (!nome || !email || !mensagem) {
      retorno.textContent = `Preenche nome, e-mail e mensagem antes de enviar.`;
      return;
    }

    retorno.innerHTML = `
      <p><strong>Mensagem registada com sucesso!</strong></p>
      <p>Obrigado, ${nome} (${email}). Assunto: ${assunto}.</p>
      <p>Resumo: "${mensagem}"</p>
    `;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMobile();
  configurarFiltros();
  configurarFormulario();
  renderizarCatalogo();
  renderizarListaSalvos();
});