// main.js
document.addEventListener("DOMContentLoaded", () => {

  // Função segura para obter elemento por id (retorna null se não existir)
  const $ = id => document.getElementById(id) || null;

  function calcularMediaBimestre(bimestre) {
    const nota1El = $(`b${bimestre}-grade1`);
    const nota2El = $(`b${bimestre}-grade2`);
    const spanSoma = $(`b${bimestre}-sum`);
    const spanMedia = $(`b${bimestre}-avg`);
    if (!nota1El || !nota2El || !spanSoma || !spanMedia) return null;

    const nota1 = parseFloat(nota1El.value.replace(",", ".")); // aceita vírgula
    const nota2 = parseFloat(nota2El.value.replace(",", "."));
    if (isNaN(nota1) || isNaN(nota2)) {
      spanSoma.textContent = "—";
      spanMedia.textContent = "—";
      spanMedia.style.color = "";
      return null;
    }

    const soma = nota1 + nota2;
    const media = soma / 2;

    spanSoma.textContent = soma.toFixed(2);
    spanMedia.textContent = media.toFixed(2);
    spanMedia.style.color = media >= 6 ? "#28a745" : "#dc3545";

    return media;
  }

  function limparBimestre(bimestre) {
    const nota1El = $(`b${bimestre}-grade1`);
    const nota2El = $(`b${bimestre}-grade2`);
    const spanSoma = $(`b${bimestre}-sum`);
    const spanMedia = $(`b${bimestre}-avg`);
    if (nota1El) nota1El.value = "";
    if (nota2El) nota2El.value = "";
    if (spanSoma) spanSoma.textContent = "—";
    if (spanMedia) { spanMedia.textContent = "—"; spanMedia.style.color = ""; }
  }

  // Vincula os botões se existirem
  for (let i = 1; i <= 4; i++) {
    const btnCalc = $(`b${i}-calc`);
    const btnClear = $(`b${i}-clear`);
    if (btnCalc) btnCalc.addEventListener("click", () => calcularMediaBimestre(i));
    if (btnClear) btnClear.addEventListener("click", () => limparBimestre(i));
  }

  function calcularMediaFinal() {
    let total = 0;
    let count = 0;
    for (let i = 1; i <= 4; i++) {
      const mediaText = $(`b${i}-avg`)?.textContent;
      const media = mediaText ? parseFloat(mediaText.replace(",", ".")) : NaN;
      if (!isNaN(media)) { total += media; count++; }
    }
    const finalSpan = $("final-average");
    if (!finalSpan) return;
    if (count === 0) {
      finalSpan.textContent = "—";
      finalSpan.style.color = "";
      return;
    }
    const finalAvg = (total / count);
    finalSpan.textContent = finalAvg.toFixed(2);
    finalSpan.style.color = finalAvg >= 6 ? "#28a745" : "#dc3545";
  }

  function limparTudo() {
    for (let i = 1; i <= 4; i++) limparBimestre(i);
    const finalSpan = $("final-average");
    if (finalSpan) { finalSpan.textContent = "—"; finalSpan.style.color = ""; }
  }

  const finalCalcBtn = $("final-calc");
  const finalClearBtn = $("final-clear");
  if (finalCalcBtn) finalCalcBtn.addEventListener("click", calcularMediaFinal);
  if (finalClearBtn) finalClearBtn.addEventListener("click", limparTudo);

});
