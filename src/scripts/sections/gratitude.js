import { default as Swiper } from "swiper";
import { Autoplay } from "swiper/modules";

if (document.getElementById("gratitude")) {
  initSwiper();
}

function initSwiper() {
  new Swiper(".gratitude__items", {
    modules: [Autoplay],
    slidesPerView: 1,
    spaceBetween: 16,
    autoplay: {
      delay: 3000,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
    },
  });
}
