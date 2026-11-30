
/* =========================================
   CARROSSEL INFINITO DE DOAÇÕES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const trilho = document.querySelector(".carrossel-trilho");

    if (!trilho) return;

    const grupoOriginal = trilho.querySelector(".carrossel-grupo");

    if (!grupoOriginal) return;

    // Duplica a sequência de produtos
    const grupoDuplicado = grupoOriginal.cloneNode(true);

    // Impede a leitura repetida por leitores de tela
    grupoDuplicado.setAttribute("aria-hidden", "true");

    // Adiciona a cópia ao trilho
    trilho.appendChild(grupoDuplicado);

});
