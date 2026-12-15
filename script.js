document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
  
    // Menu responsivo para celulares.
    menuButton?.addEventListener("click", () => {
      const aberto = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(aberto));
      menuButton.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
  
    // Fecha o menu após selecionar uma seção.
    navLinks?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Abrir menu");
      });
    });
  
    // Atualiza o ano automaticamente no rodapé.
    const ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
  
    // Animação discreta ao entrar na área visível.
    const elementos = document.querySelectorAll(
      ".section-heading, .about-grid, .skill-card, .timeline-item, .project-card, .contact-copy"
    );
  
    if ("IntersectionObserver" in window) {
      const observador = new IntersectionObserver((entradas, observer) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observer.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.12 });
  
      elementos.forEach((elemento) => {
        elemento.classList.add("reveal");
        observador.observe(elemento);
      });
    } else {
      elementos.forEach((elemento) => elemento.classList.add("visible"));
    }
  });
  