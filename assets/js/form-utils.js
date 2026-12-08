"use strict";

function setFieldState(input, errorEl, message) {
    if (message) {
        errorEl.textContent = message;
        errorEl.classList.remove("hidden");
        input.classList.remove("border-line", "focus:ring-accent/30");
        input.classList.add("border-red-500", "focus:ring-red-500/30");
        input.setAttribute("aria-invalid", "true");
    } else {
        errorEl.textContent = "";
        errorEl.classList.add("hidden");
        input.classList.remove("border-red-500", "focus:ring-red-500/30");
        input.classList.add("border-line", "focus:ring-accent/30");
        input.removeAttribute("aria-invalid");
    }
}

// Validasi saat keluar dari field, lalu cek ulang tiap ketik kalau masih salah.
function attachLiveValidation(input, errorEl, validate) {
    input.addEventListener("blur", function () {
        setFieldState(input, errorEl, validate(input.value));
    });
    input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
            setFieldState(input, errorEl, validate(input.value));
        }
    });
}
