// RayCo Tech — interações da landing page
// Três coisas simples: menu do celular, ano automático e animação de entrada.

(function () {
  "use strict";

  // 1) Menu mobile: o botão hambúrguer abre e fecha a navegação.
  var botaoMenu = document.querySelector(".menu-toggle");
  var navegacao = document.getElementById("nav");

  if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", function () {
      var aberto = navegacao.classList.toggle("aberto");
      botaoMenu.setAttribute("aria-expanded", String(aberto));
      botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    // Ao clicar em um link do menu, fecha para mostrar a seção escolhida.
    navegacao.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navegacao.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  // 2) Ano do rodapé sempre atual, sem precisar editar o HTML.
  var ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = String(new Date().getFullYear());
  }

  // 3) Animação suave: cada bloco com a classe .revelar aparece ao rolar até ele.
  var blocos = document.querySelectorAll(".revelar");
  var prefereSemMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefereSemMovimento || !("IntersectionObserver" in window)) {
    // Respeita quem prefere sem animação (e navegadores antigos): mostra tudo.
    blocos.forEach(function (bloco) {
      bloco.classList.add("visivel");
    });
    return;
  }

  var observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  blocos.forEach(function (bloco) {
    observador.observe(bloco);
  });
})();
