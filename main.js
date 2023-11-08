import { bookList } from "./bookFile.js";

// Js for slider
const sliderList = document.querySelector(".slider-list");
const sliderItems = document.querySelectorAll(".slider-item");
const dots = document.querySelectorAll(".slider-dots li");
const prevSliderBtn = document.getElementById("prev");
const nextSliderBtn = document.getElementById("next");
let refreshSlider = setInterval(() => {
  next.click();
}, 4000);
let active = 0;
const sliderItemsSize = sliderItems.length - 1;
const reloadSlider = () => {
  let checkLeft = sliderItems[active].offsetLeft;
  sliderList.style.left = -checkLeft + "px";

  let lastActiveDot = document.querySelector(".slider-dots li.active");

  lastActiveDot.classList.remove("active");
  dots[active].classList.add("active");

  clearInterval(refreshSlider);
  refreshSlider = setInterval(() => {
    next.click();
  }, 4000);
};
dots.forEach((li, index) => {
  li.addEventListener("click", function () {
    active = index;
    reloadSlider();
  });
});
nextSliderBtn.addEventListener("click", () => {
  if (active + 1 > sliderItemsSize) active = 0;
  else active++;
  reloadSlider();
});
prevSliderBtn.addEventListener("click", () => {
  if (active - 1 < 0) active = sliderItemsSize;
  else active--;
  reloadSlider();
});

