const popup = document.getElementById("popup");
const closeBtn = document.getElementById("popupClose");

// Show popup after 1.5s
setTimeout(() => {
  popup.classList.add("show");
}, 1500);

// Close popup
closeBtn.addEventListener("click", () => {
  popup.classList.remove("show");
});

// Optional: click outside to close
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("show");
  }
});
