console.log("SIGNIN JS LOADED");

window.Page = {
  init() {
    const backBtn = document.getElementById("backBtn");
    const form = document.getElementById("signin-form");
    const signinBtn = document.getElementById("signin");
    const signupBtn = document.getElementById("signup");
    const googleBtn = document.getElementById("google");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const status = document.getElementById("status");

    const persistSession = (value) => {
      localStorage.setItem("demo-user", value);
      window.location.href = "/";
    };

    backBtn?.addEventListener("click", () => {
      window.history.back();
    });

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!email?.value || !password?.value) {
        status.textContent = "Please enter both your email and password.";
        return;
      }

      status.textContent = "Signed in successfully.";
      persistSession(email.value);
    });

    signinBtn?.addEventListener("click", () => {
      form?.requestSubmit();
    });

    signupBtn?.addEventListener("click", () => {
      if (!email?.value || !password?.value) {
        status.textContent = "Please enter both your email and password to create an account.";
        return;
      }

      status.textContent = "Account created. You can sign in now.";
    });

    googleBtn?.addEventListener("click", () => {
      status.textContent = "Google sign-in is currently unavailable. Please use email sign-in.";
    });
  },
  destroy() {
    console.log("Signin cleanup complete");
  },
};
