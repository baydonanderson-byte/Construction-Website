console.log("GALLERY JS LOADED");

window.Page = {
  init() {
    initHomeGallery();
  },
  destroy() {
    document.removeEventListener("click", handleGalleryClick);
    document.removeEventListener("keydown", handleKeydown);
  },
};

let handleGalleryClick = null;
let handleKeydown = null;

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

  let scale = 1;
  let pos = { x: 0, y: 0 };
  let isDragging = false;
  let start = { x: 0, y: 0 };

  function applyTransform() {
    zoomImg.style.transform = `translate(${pos.x}px, ${pos.y}px) scale(${scale})`;
  }

  function resetZoom() {
    scale = 1;
    pos = { x: 0, y: 0 };
    applyTransform();
  }

  zoomImg.onload = resetZoom;

  zoom.addEventListener("wheel", (e) => {
    e.preventDefault();
    scale += e.deltaY * -0.001;
    scale = Math.min(Math.max(1, scale), 4);
    applyTransform();
  });

  zoomImg.addEventListener("dblclick", () => {
    scale = scale === 1 ? 2 : 1;
    applyTransform();
  });

  zoomImg.addEventListener("mousedown", (e) => {
    if (scale === 1) return;
    isDragging = true;
    start = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    pos.x = e.clientX - start.x;
    pos.y = e.clientY - start.y;
    applyTransform();
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });

  let lastDist = null;

  zoomImg.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 2) return;

    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (!lastDist) lastDist = dist;

    scale += (dist - lastDist) * 0.005;
    scale = Math.min(Math.max(1, scale), 4);
    lastDist = dist;
    applyTransform();
  });

  zoomImg.addEventListener("touchend", () => {
    lastDist = null;
  });

  let startX = 0;
  zoomImg.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));

  zoomImg.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (diff > 50) showImage(currentIndex - 1);
    if (diff < -50) showImage(currentIndex + 1);
  });
}

setTimeout(initHomeGallery, 100);
