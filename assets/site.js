const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const group = button.closest("[data-filter-group]");
    if (!group) return;

    group.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    group.querySelectorAll("[data-category]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

window.selectPosition = (position) => {
  const select = document.querySelector("#position");
  if (select) {
    select.value = position;
  }
};

const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwlpL01DCX0IFYhR_CrRyAqwqlzyq_XcMXV95Q2NvN-fsV_ueRmKFCw9SzyQptJkYzPtw/exec";

document.querySelectorAll("[data-google-sheet-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");
    const submitButton = form.querySelector("button[type='submit']");
    const endpointReady = GOOGLE_SHEET_WEB_APP_URL.startsWith("https://script.google.com/");

    if (!endpointReady) {
      if (status) {
        status.textContent = "Google Sheet connection is not deployed yet.";
        status.className = "form-status error";
      }
      return;
    }

    if (status) {
      status.textContent = "Submitting application...";
      status.className = "form-status";
    }
    if (submitButton) submitButton.disabled = true;

    const formData = new FormData(form);
    formData.append("submittedAt", new Date().toISOString());

    try {
      await fetch(GOOGLE_SHEET_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData
      });

      form.reset();
      if (status) {
        status.textContent = "Application submitted successfully.";
        status.className = "form-status success";
      }
    } catch (error) {
      if (status) {
        status.textContent = "Could not submit right now. Please try again.";
        status.className = "form-status error";
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
});
