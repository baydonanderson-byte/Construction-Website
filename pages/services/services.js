console.log("SERVICES JS LOADED");

window.Page = {
  init() {
    const modal = document.getElementById("service-modal");
    const closeBtn = document.querySelector(".service-close");
    const contactBtn = document.getElementById("service-contact");

    if (modal && closeBtn) {
      closeBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
      });

      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
    }

    if (contactBtn) {
      contactBtn.onclick = () => {
        window.location.href = "/contact";
      };
    }
  },
  destroy() {
    console.log("Services cleanup complete");
  },
};
