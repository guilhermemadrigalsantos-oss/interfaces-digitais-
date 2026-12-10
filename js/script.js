
document.addEventListener("DOMContentLoaded", function () {

    console.log("Conecta Tech carregado com sucesso!");

    // Navegação suave pelos links
    const links = document.querySelectorAll('nav a');

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Você acessou: " + link.textContent);
        });
    });

    // Efeito nos cartões de artigos
    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.transition = "0.3s";
        });
    });

});
