document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.querySelector(".galeria-home-slider");
    const itens = document.querySelectorAll(".galeria-home-item");
    const possuiMouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!galeria) return;

    function ativarImagem(itemSelecionado) {
        itens.forEach(item => {
            const ativo = item === itemSelecionado;

            item.classList.toggle("ativo", ativo);
            item.setAttribute("aria-pressed", String(ativo));
        });
    }

    function resetarGaleria() {
        ativarImagem(null);
    }

    itens.forEach(item => {
        item.addEventListener("mouseenter", () => {
            if (possuiMouse.matches) {
                ativarImagem(item);
            }
        });

        item.addEventListener("click", () => {
            if (item.classList.contains("ativo") && !possuiMouse.matches) {
                resetarGaleria();
            } else {
                ativarImagem(item);
            }
        });

        item.addEventListener("focus", () => {
            if (item.matches(":focus-visible")) {
                ativarImagem(item);
            }
        });
    });

    galeria.addEventListener("mouseleave", resetarGaleria);

    galeria.addEventListener("focusout", event => {
        if (!galeria.contains(event.relatedTarget)) {
            resetarGaleria();
        }
    });
});
