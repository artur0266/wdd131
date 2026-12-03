const produtos = [
  {
    id: "fc-1888",
    nome: "capacitor de fluxo",
    classificacaomedia: 4.5
  },
  {
    id: "fc-2050",
    nome: "fios elétricos",
    classificacaomedia: 4.7
  },
  {
    id: "fs-1987",
    nome: "circuitos de tempo",
    classificacaomedia: 3.5
  },
  {
    id: "ac-2000",
    nome: "reator de baixa tensão",
    classificacaomedia: 3.9
  },
  {
    id: "jj-1969",
    nome: "equalizador de distorção",
    classificacaomedia: 5.0
  }
];

document.addEventListener("DOMContentLoaded", () => {
    const selectProduto = document.getElementById("produto");
    if (selectProduto) {
        produtos.forEach(produto => {
            const option = document.createElement("option");
            option.value = produto.id;
            option.textContent = produto.nome;
            selectProduto.appendChild(option);
        });
    }

    const contadorElemento = document.getElementById("contadorAvaliacoes");
    if (contadorElemento) {
        let numAvaliacoes = Number(window.localStorage.getItem("numAvaliacoes-ls")) || 0;
        numAvaliacoes++;
        window.localStorage.setItem("numAvaliacoes-ls", numAvaliacoes);
        contadorElemento.textContent = numAvaliacoes;
    }

    const currentYearSpan = document.getElementById("currentyear");
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    const lastModifiedP = document.getElementById("lastModified");
    if (lastModifiedP) {
        lastModifiedP.textContent = `Última Modificação: ${document.lastModified}`;
    }
});