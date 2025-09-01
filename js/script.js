let index = 0;
const slides = document.querySelectorAll('.slides img');
const total = slides.length;

// Carrusel siguiente
const nextSlide = () => {
  slides[index].classList.remove('active');
  index = (index + 1) % total;
  slides[index].classList.add('active');
};

// Carrusel anterior
const prevSlide = () => {
  slides[index].classList.remove('active');
  index = (index - 1 + total) % total;
  slides[index].classList.add('active');
};

document.querySelector('.next').addEventListener('click', nextSlide);
document.querySelector('.prev').addEventListener('click', prevSlide);

// Cambio automático cada 3 segundos
setInterval(nextSlide, 3000);

// Mostrar/ocultar apartados con clase
function mostrarApartados(boton) {
  const grid = boton.nextElementSibling;
  grid.classList.toggle("activo");
}
