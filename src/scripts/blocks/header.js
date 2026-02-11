document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".header__btn-menu");
  const nav = document.querySelector(".header__nav");
  const headerTop = document.querySelector(".header__top");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      nav.classList.toggle("header__nav--active");
      menuButton.classList.toggle("header__btn-menu--active");

      if (nav.classList.contains("header__nav--active")) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });

    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        nav.classList.remove("header__nav--active");
        menuButton.classList.remove("header__btn-menu--active");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("click", function (event) {
      if (
        !nav.contains(event.target) &&
        !menuButton.contains(event.target) &&
        nav.classList.contains("header__nav--active")
      ) {
        nav.classList.remove("header__nav--active");
        menuButton.classList.remove("header__btn-menu--active");
        document.body.style.overflow = "";
      }
    });
  }
});
