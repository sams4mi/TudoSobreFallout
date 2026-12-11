document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("show");

            const menuAberto = navigation.classList.contains("show");

            menuToggle.setAttribute("aria-expanded", menuAberto);
            menuToggle.setAttribute(
                "aria-label",
                menuAberto ? "Fechar menu" : "Abrir menu"
            );

            menuToggle.textContent = menuAberto ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");
                menuToggle.textContent = "☰";
            });
        });

        document.addEventListener("click", function (event) {
            const clicouNoMenu = navigation.contains(event.target);
            const clicouNoBotao = menuToggle.contains(event.target);

            if (!clicouNoMenu && !clicouNoBotao) {
                navigation.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");
                menuToggle.textContent = "☰";
            }
        });
    }

    const linksInternos = document.querySelectorAll('a[href^="#"]');

    linksInternos.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const destino = document.querySelector(
                link.getAttribute("href")
            );

            if (destino) {
                event.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    const anoAtual = document.querySelector(".current-year");

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }
});