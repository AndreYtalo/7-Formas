const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    slide.style.left = "100%";
    if (i === index) {
      slide.classList.add("active");
      slide.style.left = "0";
    }
  });
}

nextBtn.addEventListener("click", () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

prevBtn.addEventListener("click", () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

// Gesto de deslizar (celular)
let startX = 0;
let endX = 0;

document.querySelector(".carousel").addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.querySelector(".carousel").addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextBtn.click();
  else if (endX - startX > 50) prevBtn.click();
});
