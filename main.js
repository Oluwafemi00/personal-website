// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () =>
    setOpen(!nav.classList.contains("open")),
  );
  nav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

// Contact form (Formspree)
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");

if (form && note) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Sending...";
    note.className = "form-note";
    note.textContent = "";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      note.textContent =
        "Thank you. Your message was sent and I'll reply soon.";
    } catch {
      note.className = "form-note error";
      note.textContent =
        "Your message could not be sent. Please try again or use the links above.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Send message";
    }
  });
}
