"use strict";

const form = document.getElementById("registerForm");

const RULES = {
    firstName: function (value) {
        const text = value.trim();
        if (text === "") return "Nama depan wajib diisi.";
        if (text.length > 40) return "Nama depan maksimal 40 karakter.";
        return "";
    },

    lastName: function (value) {
        const text = value.trim();
        if (text === "") return "Nama belakang wajib diisi.";
        if (text.length > 40) return "Nama belakang maksimal 40 karakter.";
        return "";
    },

    nim: function (value) {
        const text = value.trim();
        if (text === "") return "NIM wajib diisi.";
        if (!/^\d+$/.test(text)) return "NIM hanya boleh berisi angka.";
        if (text.length > 7) return "NIM maksimal 7 digit.";
        return "";
    },

    phone: function (value) {
        const text = value.trim();
        if (text === "") return "Nomor telepon wajib diisi.";
        if (!/^\d+$/.test(text)) return "Nomor telepon hanya boleh berisi angka.";
        if (text.length > 15) return "Nomor telepon maksimal 15 digit.";
        return "";
    },

    email: function (value) {
        const text = value.trim();
        if (text === "") return "Email wajib diisi.";
        if (!/^[A-Za-z0-9]+(\.[A-Za-z0-9]+)*@unai\.edu$/i.test(text)) {
            return "Email harus menggunakan domain @unai.edu (huruf, angka, dan titik saja sebelum @).";
        }
        return "";
    },

    password: function (value) {
        if (value === "") return "Password wajib diisi.";
        if (value.length < 8 || value.length > 16) return "Password harus 8–16 karakter.";
        if (!/^[A-Za-z0-9]+$/.test(value)) return "Password hanya boleh huruf dan angka (tanpa simbol atau spasi).";
        if (!/[A-Z]/.test(value)) return "Password harus memiliki minimal 1 huruf besar.";
        if (!/[a-z]/.test(value)) return "Password harus memiliki minimal 1 huruf kecil.";
        if (!/[0-9]/.test(value)) return "Password harus memiliki minimal 1 angka.";
        return "";
    }
};

function getElements(key) {
    return {
        input: document.getElementById(key),
        errorEl: document.getElementById("err-" + key)
    };
}

function clearAll() {
    Object.keys(RULES).forEach(function (key) {
        const el = getElements(key);
        setFieldState(el.input, el.errorEl, "");
    });
}

Object.keys(RULES).forEach(function (key) {
    const el = getElements(key);
    attachLiveValidation(el.input, el.errorEl, RULES[key]);
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;

    Object.keys(RULES).forEach(function (key) {
        const el = getElements(key);
        const message = RULES[key](el.input.value);
        setFieldState(el.input, el.errorEl, message);
        if (message && firstInvalid === null) {
            firstInvalid = el.input;
        }
    });

    if (firstInvalid !== null) {
        firstInvalid.focus();
        return;
    }

    alert("Registration Successful");
    form.reset();
    clearAll();
});

form.addEventListener("reset", function () {
    clearAll();
});