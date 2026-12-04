/* =========================================================
   CONTACT FORM — validation + sending through EmailJS
   ========================================================= */
(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const submit = document.getElementById("cfSubmit");
  const label = submit && submit.querySelector("span");
  const icon = submit && submit.querySelector("i");

  if (window.emailjs) emailjs.init("71ayPBZbanRvBQ3-N");

  // live re-validation once the user has tried to submit
  form.addEventListener("input", (e) => {
    if (!form.classList.contains("was-validated")) return;
    e.target.setAttribute("aria-invalid", e.target.validity.valid ? "false" : "true");
  });

  function setSending(on) {
    if (!submit) return;
    submit.disabled = on;
    if (label) label.textContent = t(on ? "form.sending" : "form.send");
    if (icon) icon.className = on ? "bi bi-arrow-repeat spin" : "bi bi-send-fill";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      form.querySelectorAll("input, textarea").forEach((f) => f.setAttribute("aria-invalid", f.validity.valid ? "false" : "true"));
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      form.animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(0)" }], { duration: 380, easing: "ease-out" });
      return;
    }

    if (!window.emailjs) {
      showToast(t("toast.errT"), t("toast.errM"), "error");
      return;
    }

    setSending(true);
    emailjs.sendForm("service_cpdw99k", "template_kviyiwn", form).then(
      () => {
        showToast(t("toast.okT"), t("toast.okM"), "success");
        form.reset();
        form.classList.remove("was-validated");
        setSending(false);
      },
      (error) => {
        console.error("EmailJS failed:", error);
        showToast(t("toast.errT"), t("toast.errM"), "error");
        setSending(false);
      }
    );
  });
})();
