console.log("HOME JS LOADED");

let handleGalleryClick = null;
let handleKeydown = null;
let handleScroll = null;

window.Page = {
  init() {
    initHomeGallery();
    initHeaderState();
  },
  destroy() {
    if (handleGalleryClick) {
      document.removeEventListener("click", handleGalleryClick);
      handleGalleryClick = null;
    }

    if (handleKeydown) {
      document.removeEventListener("keydown", handleKeydown);
      handleKeydown = null;
    }

    if (handleScroll) {
      window.removeEventListener("scroll", handleScroll, { passive: true });
      handleScroll = null;
    }
  },
};

export function init() {
  window.Page?.init();
}

export function destroy() {
  window.Page?.destroy();
}

function initHeaderState() {
  const header = document.querySelector("header.main-nav, header");

  if (!header) return;

  handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
      header.classList.remove("transparent");
    } else {
      header.classList.add("transparent");
      header.classList.remove("scrolled");
    }
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
}

function initHomeGallery() {
  const zoom = document.getElementById("zoom");
  const zoomImg = document.getElementById("zoom-img");
  const closeBtn = document.getElementById("zoom-close");
  const images = [...document.querySelectorAll(".project-card img")];
  const nextBtn = zoom?.querySelector(".next");
  const prevBtn = zoom?.querySelector(".prev");

  if (!zoom || !zoomImg || !closeBtn || images.length === 0) return;

  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    zoomImg.src = images[currentIndex].src;
  }

  handleGalleryClick = (e) => {
    const img = e.target.closest(".project-card img");
    if (!img) return;

    currentIndex = images.indexOf(img);
    showImage(currentIndex);
    zoom.classList.remove("hidden");
    resetZoom();
  };

  document.addEventListener("click", handleGalleryClick);

  closeBtn.addEventListener("click", () => {
    zoom.classList.add("hidden");
  });

  zoom.addEventListener("click", (e) => {
    if (e.target === zoom) zoom.classList.add("hidden");
  });

  nextBtn?.addEventListener("click", () => showImage(currentIndex + 1));
  prevBtn?.addEventListener("click", () => showImage(currentIndex - 1));

  handleKeydown = (e) => {
    if (zoom.classList.contains("hidden")) return;

    if (e.key === "ArrowRight") showImage(currentIndex + 1);
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "Escape") zoom.classList.add("hidden");
  };

  document.addEventListener("keydown", handleKeydown);

  let startX = 0;
  zoomImg.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));

  zoomImg.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 50) showImage(currentIndex - 1);
    if (diff < -50) showImage(currentIndex + 1);
  });
}

