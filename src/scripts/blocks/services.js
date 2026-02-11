function initServicesAccordion() {
  const serviceItems = document.querySelectorAll(".services__item");

  if (!serviceItems.length) return;

  serviceItems.forEach((item) => {
    const subitems = item.querySelector(".services__subitems");
    const header = item.querySelector(".services__item-name");
    const btnMore = item.querySelector(".services__subitems-btn-more");

    if (!subitems) return;

    let isExpanded = false;

    function updateShowMoreButton() {
      if (!btnMore) return;

      const subitemsWraps = subitems.querySelectorAll(".services__subitems-wrap");
      const isOpen = item.classList.contains("services__item--open");
      const hasMoreThan6 = subitemsWraps.length > 6;

      if (hasMoreThan6 && isOpen && !isExpanded) {
        btnMore.style.display = "flex";
      } else {
        btnMore.style.display = "none";
      }
    }

    function hideExcessItems() {
      if (isExpanded) return;

      const subitemsWraps = subitems.querySelectorAll(".services__subitems-wrap");

      subitemsWraps.forEach((wrap, index) => {
        if (index >= 6) {
          wrap.classList.add("services__subitems-wrap--hidden");
        } else {
          wrap.classList.remove("services__subitems-wrap--hidden");
        }
      });
    }

    function showAllItems() {
      const subitemsWraps = subitems.querySelectorAll(".services__subitems-wrap");

      subitemsWraps.forEach((wrap) => {
        wrap.classList.remove("services__subitems-wrap--hidden");
      });
    }

    function handleShowMoreClick(e) {
      e.stopPropagation();

      const hiddenWraps = subitems.querySelectorAll(".services__subitems-wrap--hidden");

      if (hiddenWraps.length === 0) return;

      hiddenWraps.forEach((wrap) => {
        wrap.classList.remove("services__subitems-wrap--hidden");
      });

      isExpanded = true;

      updateShowMoreButton();
    }

    hideExcessItems();
    updateShowMoreButton();

    if (btnMore) {
      btnMore.addEventListener("click", handleShowMoreClick);
    }

    const handleClick = (e) => {
      if (e.target.closest(".services__subitems")) {
        return;
      }

      if (e.target.closest(".services__subitems-btn")) {
        return;
      }

      if (e.target.closest(".services__subitems-btn-more")) {
        return;
      }

      const currentlyOpen = document.querySelector(".services__item--open");

      if (currentlyOpen && currentlyOpen !== item) {
        currentlyOpen.classList.remove("services__item--open");
        const closedBtnMore = currentlyOpen.querySelector(".services__subitems-btn-more");
        if (closedBtnMore) closedBtnMore.style.display = "none";
      }

      if (item.classList.contains("services__item--open")) {
        item.classList.remove("services__item--open");
        updateShowMoreButton();
      } else {
        if (isExpanded) {
          showAllItems();
        } else {
          hideExcessItems();
        }

        item.classList.add("services__item--open");
        updateShowMoreButton();
      }
    };

    if (header) {
      header.addEventListener("click", handleClick);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initServicesAccordion();
});
