// app.js

document.addEventListener("DOMContentLoaded", function () {
  const selOperacao = document.getElementById("operacao");
  const campoP = document.getElementById("campo-P");
  const campoA = document.getElementById("campo-A");

  const inputP = document.getElementById("P");
  const inputA = document.getElementById("A");
  const inputI = document.getElementById("i");
  const inputN = document.getElementById("n");

  const btn = document.getElementById("btnCalcular");
  const divResultado = document.getElementById("resultado");

  console.log("EDRO | FinCalc™ — Tela carregada.");

  // 1. Trocar os campos exibidos conforme a operação
  selOperacao.addEventListener("change", function () {
    const op = selOperacao.value;
    if (op === "A") {
      // calcular A a partir de P
      campoP.style.display = "block";
      campoA.style.display = "none";
      inputA.value = "";
      divResultado.textContent = "";
    } else if (op === "P" || op === "F") {
      // calcular P ou F a partir de A
      campoP.style.display = "none";
      campoA.style.display = "block";
      inputP.value = "";
      divResultado.textContent = "";
    }
  });

  // 2. Clique no botão
  btn.addEventListener("click", function () {
    const op = selOperacao.value;

    // Ler i e n (com troca de vírgula por ponto)
    let iPercent = (inputI.value || "").replace(",", ".");
    let nStr = (inputN.value || "").replace(",", ".");
    const iNumPercent = parseFloat(iPercent);
    const nNum = parseInt(nStr, 10);

    if (isNaN(iNumPercent) || isNaN(nNum) || nNum <= 0) {
      divResultado.textContent = "Informe taxa e número de períodos válidos.";
      return;
    }

    // taxa em decimal
    const i = iNumPercent / 100;

    // Escolhe a operação
    if (op === "A") {
      // calcular A a partir de P, i, n
      let Pstr = (inputP.value || "").replace(",", ".");
      const Pnum = parseFloat(Pstr);

      if (isNaN(Pnum)) {
        divResultado.textContent = "Informe o Valor Presente (P).";
        return;
      }

      let A;
      if (i === 0) {
        A = Pnum / nNum;
      } else {
        const fator = Math.pow(1 + i, nNum);
        A = Pnum * (i * fator) / (fator - 1);
      }

      divResultado.textContent = `Parcela uniforme (A) = ${A.toFixed(2)}`;
    }

    else if (op === "P") {
      // calcular P a partir de A, i, n
      let Astr = (inputA.value || "").replace(",", ".");
      const Anum = parseFloat(Astr);

      if (isNaN(Anum)) {
        divResultado.textContent = "Informe a Parcela (A).";
        return;
      }

      let P;
      if (i === 0) {
        P = Anum * nNum;
      } else {
        const fator = Math.pow(1 + i, nNum);
        P = Anum * (fator - 1) / (i * fator);
      }

      divResultado.textContent = `Valor Presente (P) = ${P.toFixed(2)}`;
    }

    else if (op === "F") {
      // calcular F a partir de A, i, n
      let Astr = (inputA.value || "").replace(",", ".");
      const Anum = parseFloat(Astr);

      if (isNaN(Anum)) {
        divResultado.textContent = "Informe a Parcela (A).";
        return;
      }

      let F;
      if (i === 0) {
        F = Anum * nNum;
      } else {
        const fator = Math.pow(1 + i, nNum);
        F = Anum * (fator - 1) / i;
      }

      divResultado.textContent = `Valor Futuro (F) = ${F.toFixed(2)}`;
    }

    else {
      divResultado.textContent = "Operação não reconhecida.";
    }
  });
});
