window.Page = {
  init() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    if (!form) return;

    if (typeof window.emailjs === "undefined") {
      if (status) {
        status.textContent = "The contact form is temporarily unavailable. Please email us directly.";
      }
      return;
    }

    window.emailjs.init("PjhxwX2eiJ6Vt9p40-BLIC_KEY");

    this.handleSubmit = (e) => {
      e.preventDefault();

      window.emailjs
        .sendForm("service_xom81nd", "template_i9oym6s", form)
        .then(() => {
          if (status) status.textContent = "Message sent successfully!";
          form.reset();

          setTimeout(() => {
            window.location.href = "/contact";
          }, 1000);
        })
        .catch((err) => {
          console.error(err);
          alert("Failed to send message");
        });
    };

    form.addEventListener("submit", this.handleSubmit);
  },

  destroy() {
    const form = document.getElementById("contact-form");

    if (form && this.handleSubmit) {
      form.removeEventListener("submit", this.handleSubmit);
    }
  },
};
