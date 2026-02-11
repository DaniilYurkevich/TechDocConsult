class AnchorNavigation {
  constructor() {
    this.observer = null;
    this.currentAnchor = null;
    this.anchorLinks = new Map();
    this.anchorElements = new Map();
    this.isUpdatingHash = false;
    this.ignoreScroll = false;
    this.scrollTimeout = null;
    this.headerOffset = 0;
    this.asideElement = document.querySelector(".service__aside");
    this.asideTitle = document.querySelector(".service__aside-title");
    this.isMobileMenuOpen = false;
    this.isInitialLoad = true;
    this.initialHash = null;

    this.init();
  }

  init() {
    this.calculateHeaderOffset();
    this.collectAnchors();
    this.setupObserver();
    this.setupClickHandlers();
    this.setupMobileMenu();
    this.setupOutsideClickHandler();
    this.handleInitialState();
  }

  handleInitialState() {
    const hash = window.location.hash.substring(1);
    this.initialHash = hash;

    if (hash && this.anchorLinks.has(hash)) {
      const targetElement = this.anchorElements.get(hash);

      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        const isElementInViewport = this.isElementInViewport(rect);

        if (!isElementInViewport) {
          setTimeout(() => {
            this.scrollToAnchor(hash, true, 800);
          }, 500);
        } else {
          this.updateActiveAnchor(hash);
        }

        this.isInitialLoad = false;
      }
    } else if (this.anchorLinks.size > 0) {
      const firstAnchor = Array.from(this.anchorLinks.keys())[0];
      if (firstAnchor) {
        this.updateActiveAnchor(firstAnchor);
      }
    }

    setTimeout(() => {
      this.isInitialLoad = false;
    }, 1500);
  }

  isElementInViewport(rect) {
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= viewportHeight &&
      rect.right <= viewportWidth
    );
  }

  setupMobileMenu() {
    if (!this.asideTitle) return;

    this.asideTitle.addEventListener("click", (e) => {
      if (window.innerWidth < 992) {
        e.stopPropagation();
        this.toggleMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 992) {
        this.closeMobileMenu();
      }
    });
  }

  toggleMobileMenu() {
    if (!this.asideElement) return;

    this.isMobileMenuOpen = !this.isMobileMenuOpen;

    if (this.isMobileMenuOpen) {
      this.asideElement.classList.add("mobile-open");
    } else {
      this.asideElement.classList.remove("mobile-open");
    }
  }

  closeMobileMenu() {
    if (!this.asideElement) return;

    this.isMobileMenuOpen = false;
    this.asideElement.classList.remove("mobile-open");
  }

  setupOutsideClickHandler() {
    document.addEventListener("click", (e) => {
      if (
        this.isMobileMenuOpen &&
        this.asideElement &&
        !this.asideElement.contains(e.target) &&
        window.innerWidth < 992
      ) {
        this.closeMobileMenu();
      }
    });
  }

  calculateHeaderOffset() {
    const header = document.querySelector("header");
    let headerHeight = 0;

    if (header) {
      headerHeight = header.offsetHeight;
    }

    this.headerOffset = headerHeight + 24;
  }

  collectAnchors() {
    const navItems = document.querySelectorAll(".service__aside-item a");

    navItems.forEach((link) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        const anchorId = href.substring(1);
        const targetElement = document.getElementById(anchorId);

        if (targetElement) {
          this.anchorLinks.set(anchorId, link);
          this.anchorElements.set(anchorId, targetElement);
        }
      }
    });
  }

  setupObserver() {
    const options = {
      root: null,
      rootMargin: `-${this.headerOffset}px 0px 0px 0px`,
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    };

    this.observer = new IntersectionObserver((entries) => {
      if (this.ignoreScroll || this.isInitialLoad) return;

      const visibleAnchors = [];
      let mostVisibleAnchor = null;
      let highestVisibility = 0;

      entries.forEach((entry) => {
        const anchorId = entry.target.id;
        if (!this.anchorLinks.has(anchorId)) return;

        const visibility = entry.intersectionRatio;

        if (entry.isIntersecting) {
          visibleAnchors.push({
            id: anchorId,
            visibility: visibility,
            top: entry.boundingClientRect.top,
          });

          if (visibility > highestVisibility) {
            highestVisibility = visibility;
            mostVisibleAnchor = anchorId;
          }
        }
      });

      if (mostVisibleAnchor && mostVisibleAnchor !== this.currentAnchor) {
        this.updateActiveAnchor(mostVisibleAnchor);
      } else if (visibleAnchors.length === 0 && this.currentAnchor) {
        let closestAnchor = null;
        let closestDistance = Infinity;

        this.anchorElements.forEach((element, id) => {
          const rect = element.getBoundingClientRect();
          if (rect.bottom <= this.headerOffset) {
            const distance = Math.abs(rect.bottom - this.headerOffset);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestAnchor = id;
            }
          }
        });

        if (closestAnchor && closestAnchor !== this.currentAnchor) {
          this.updateActiveAnchor(closestAnchor);
        }
      }
    }, options);

    this.anchorElements.forEach((element, id) => {
      this.observer.observe(element);
    });
  }

  updateActiveAnchor(anchorId) {
    this.anchorLinks.forEach((link) => {
      link.classList.remove("active");
    });

    const currentLink = this.anchorLinks.get(anchorId);
    if (currentLink) {
      currentLink.classList.add("active");
      this.currentAnchor = anchorId;

      if (!this.isInitialLoad) {
        this.updateUrlHash(anchorId);
      }
    }
  }

  updateUrlHash(anchorId) {
    if (this.isUpdatingHash) return;

    this.isUpdatingHash = true;

    if (window.location.hash.substring(1) !== anchorId) {
      const newUrl = `${window.location.pathname}${window.location.search}#${anchorId}`;
      window.history.replaceState(null, "", newUrl);
    }

    setTimeout(() => {
      this.isUpdatingHash = false;
    }, 100);
  }

  scrollToAnchor(anchorId, smooth = true, delay = 0) {
    const targetElement = this.anchorElements.get(anchorId);
    if (!targetElement) return;

    this.ignoreScroll = true;

    if (window.innerWidth < 992) {
      this.closeMobileMenu();
    }

    const elementTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementTop - this.headerOffset;

    const scrollFunction = () => {
      window.scrollTo({
        top: offsetPosition,
        behavior: smooth ? "smooth" : "auto",
      });

      this.updateActiveAnchor(anchorId);

      clearTimeout(this.scrollTimeout);
      this.scrollTimeout = setTimeout(() => {
        this.ignoreScroll = false;
      }, 800);
    };

    if (delay > 0) {
      setTimeout(scrollFunction, delay);
    } else {
      scrollFunction();
    }
  }

  setupClickHandlers() {
    this.anchorLinks.forEach((link, anchorId) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        this.scrollToAnchor(anchorId, true, 0);
      });
    });
  }

  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    clearTimeout(this.scrollTimeout);

    if (this.asideTitle) {
      this.asideTitle.removeEventListener("click", this.toggleMobileMenu);
    }

    document.removeEventListener("click", this.handleOutsideClick);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.anchorNavigation = new AnchorNavigation();
});

window.addEventListener("popstate", () => {
  if (window.anchorNavigation) {
    const hash = window.location.hash.substring(1);

    if (hash && window.anchorNavigation.anchorLinks.has(hash)) {
      const targetElement = window.anchorNavigation.anchorElements.get(hash);
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        const isElementInViewport = window.anchorNavigation.isElementInViewport(rect);

        if (!isElementInViewport) {
          window.anchorNavigation.scrollToAnchor(hash, true, 100);
        } else {
          window.anchorNavigation.updateActiveAnchor(hash);
        }
      }
    }
  }
});

window.refreshAnchorNavigation = function () {
  if (window.anchorNavigation) {
    window.anchorNavigation.destroy();
  }
  window.anchorNavigation = new AnchorNavigation();
};

window.addEventListener("resize", () => {
  if (window.anchorNavigation) {
    window.anchorNavigation.calculateHeaderOffset();
  }
});

window.scrollToAnchor = function (anchorId) {
  if (window.anchorNavigation) {
    window.anchorNavigation.scrollToAnchor(anchorId, true, 0);
  }
};
