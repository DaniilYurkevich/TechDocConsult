function initBlogPagination() {
  const blogContainer = document.querySelector(".blog__items");

  if (!blogContainer) return;

  const loadMoreBtn = document.querySelector(".blog__load-more") || createLoadMoreButton();
  let currentPage = 1;
  const postsPerPage = 7;
  let allPosts = [];
  let isLoading = false;

  function createLoadMoreButton() {
    const button = document.createElement("button");
    button.className = "blog__load-more btn btn--primary";
    button.textContent = "Показать еще";
    button.type = "button";
    blogContainer.parentNode.appendChild(button);
    return button;
  }

  function init() {
    if (!blogContainer) return;

    allPosts = Array.from(blogContainer.querySelectorAll(".blog__item"));

    allPosts.forEach((post, index) => {
      if (index >= postsPerPage) {
        post.style.display = "none";
      }
    });

    updateLoadMoreButton();

    loadMoreBtn.addEventListener("click", loadMorePosts);
  }

  function loadMorePosts() {
    if (isLoading) return;

    isLoading = true;
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = "Загрузка...";

    setTimeout(() => {
      currentPage++;
      const startIndex = (currentPage - 1) * postsPerPage;
      const endIndex = startIndex + postsPerPage;

      for (let i = startIndex; i < endIndex && i < allPosts.length; i++) {
        if (allPosts[i]) {
          allPosts[i].style.display = "flex";
        }
      }

      updateLoadMoreButton();

      isLoading = false;
      loadMoreBtn.disabled = false;
      loadMoreBtn.textContent = "Показать еще";

      scrollToNewPosts(startIndex);
    }, 300);
  }

  function updateLoadMoreButton() {
    const visiblePosts = allPosts.filter((post) => post.style.display !== "none").length;

    if (visiblePosts >= allPosts.length) {
      loadMoreBtn.style.display = "none";
    } else {
      loadMoreBtn.style.display = "block";
    }
  }

  function scrollToNewPosts(startIndex) {
    if (allPosts[startIndex]) {
      allPosts[startIndex].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  init();
}

document.addEventListener("DOMContentLoaded", () => {
  initBlogPagination();
});
