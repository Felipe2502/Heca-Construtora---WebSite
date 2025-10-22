let slideIndex = 1;
showSlides(slideIndex);

// Função para avançar/retroceder
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Função para ir direto a um slide específico
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  // Volta ao primeiro slide se passar do último
  if (n > slides.length) {
    slideIndex = 1
  }    
  
  // Vai para o último slide se estiver no primeiro e voltar
  if (n < 1) {
    slideIndex = slides.length
  }
  
  // Esconde todos os slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  // Remove a classe 'active' de todos os dots
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // Exibe o slide atual e marca o dot correspondente
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}

/* * Opcional: Adicionar Transição Automática
 * Descomente o código abaixo se quiser que o slideshow mude automaticamente.
 */
// autoSlides();

// function autoSlides() {
//   let slides = document.getElementsByClassName("mySlides");
//   let dots = document.getElementsByClassName("dot");
//   
//   for (i = 0; i < slides.length; i++) {
//     slides[i].style.display = "none";  
//   }
//   
//   slideIndex++;
//   
//   if (slideIndex > slides.length) {
//     slideIndex = 1
//   }    
//   
//   for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" active", "");
//   }
//
//   slides[slideIndex-1].style.display = "block";  
//   dots[slideIndex-1].className += " active";
//   
//   setTimeout(autoSlides, 5000); // Mude a imagem a cada 5 segundos (5000ms)
// }