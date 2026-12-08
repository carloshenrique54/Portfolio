// Entrada suave dos blocos ao rolar a página
const blocos = document.querySelectorAll(".case, .mini, .months li, .about__grid, .contact");
blocos.forEach((el) => el.classList.add("reveal"));

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-in");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.08 }
);
blocos.forEach((el) => observador.observe(el));

// Ano no rodapé
document.getElementById("ano-atual").textContent = new Date().getFullYear();
