"use strict";

// Konversi nilai sesuai Pedoman Akademik UNAI (bagian 8.1.5)
const GRADE_SCALE = [
    { min: 96, letter: "A",  point: 4.00 },
    { min: 90, letter: "A-", point: 3.67 },
    { min: 86, letter: "B+", point: 3.33 },
    { min: 80, letter: "B",  point: 3.00 },
    { min: 76, letter: "B-", point: 2.67 },
    { min: 70, letter: "C+", point: 2.33 },
    { min: 65, letter: "C",  point: 2.00 },
    { min: 60, letter: "C-", point: 1.67 },
    { min: 55, letter: "D+", point: 1.33 },
    { min: 50, letter: "D",  point: 1.00 },
    { min: 0,  letter: "F",  point: 0.00 }
];

const form = document.getElementById("gradeForm");
const feedback = document.getElementById("feedback");
const report = document.getElementById("report");
const historyList = document.getElementById("history");
const historyEmpty = document.getElementById("history-empty");

function validateName(value) {
    return value.trim() === "" ? "Nama mahasiswa wajib diisi." : "";
}

function validateNim(value) {
    return value.trim() === "" ? "NIM wajib diisi." : "";
}

function validateScore(value) {
    const text = value.trim();
    if (text === "") return "Nilai wajib diisi.";

    const score = Number(text);
    if (!Number.isFinite(score)) return "Nilai harus berupa angka.";
    if (score < 0 || score > 100) return "Nilai harus di antara 0 dan 100.";
    return "";
}

const FIELDS = [
    { id: "studentName", errorId: "err-studentName", validate: validateName },
    { id: "nim",         errorId: "err-nim",         validate: validateNim },
    { id: "task1",       errorId: "err-task1",       validate: validateScore },
    { id: "task2",       errorId: "err-task2",       validate: validateScore },
    { id: "task3",       errorId: "err-task3",       validate: validateScore }
];

function determineGrade(score) {
    for (const item of GRADE_SCALE) {
        if (score >= item.min) return item;
    }
    return GRADE_SCALE[GRADE_SCALE.length - 1];
}

function setStatus(message, type) {
    feedback.textContent = message;
    feedback.classList.remove("text-accent", "text-red-400");
    if (type === "success") feedback.classList.add("text-accent");
    if (type === "error") feedback.classList.add("text-red-400");
}

function clearAllFields() {
    FIELDS.forEach(function (field) {
        setFieldState(
            document.getElementById(field.id),
            document.getElementById(field.errorId),
            ""
        );
    });
}

// Tambah satu item ke riwayat, yang terbaru di atas
function addHistoryItem(entry) {
    historyEmpty.classList.add("hidden");

    const li = document.createElement("li");
    li.className = "border border-line bg-panel p-4";

    const title = document.createElement("p");
    title.className = "font-bold text-snow";
    title.textContent = entry.name + " (" + entry.nim + ")";

    const detail = document.createElement("p");
    detail.className = "mt-1 text-xs text-mute";
    detail.textContent =
        "Rata-rata " + entry.average.toFixed(2) +
        " · Grade " + entry.letter +
        " · Grade Point " + entry.point.toFixed(2);

    li.append(title, detail);
    historyList.prepend(li);
}

FIELDS.forEach(function (field) {
    attachLiveValidation(
        document.getElementById(field.id),
        document.getElementById(field.errorId),
        field.validate
    );
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;
    const values = {};

    FIELDS.forEach(function (field) {
        const input = document.getElementById(field.id);
        const message = field.validate(input.value);

        setFieldState(input, document.getElementById(field.errorId), message);
        if (message && firstInvalid === null) firstInvalid = input;
        values[field.id] = input.value.trim();
    });

    if (firstInvalid !== null) {
        report.classList.add("hidden");
        setStatus("Perhitungan gagal. Periksa kolom yang ditandai merah.", "error");
        firstInvalid.focus();
        return;
    }

    const average = (Number(values.task1) + Number(values.task2) + Number(values.task3)) / 3;
    // dibulatkan dulu baru dicari grade-nya
    const result = determineGrade(Math.round(average));

    document.getElementById("resultName").textContent = values.studentName;
    document.getElementById("resultNIM").textContent = "NIM " + values.nim;
    document.getElementById("resultAverage").textContent = "Rata-rata: " + average.toFixed(2);
    document.getElementById("resultGrade").textContent = result.letter;
    document.getElementById("resultPoint").textContent = "Grade Point: " + result.point.toFixed(2);

    report.classList.remove("hidden");
    setStatus("Perhitungan berhasil.", "success");

    addHistoryItem({
        name: values.studentName,
        nim: values.nim,
        average: average,
        letter: result.letter,
        point: result.point
    });
});

form.addEventListener("reset", function () {
    report.classList.add("hidden");
    setStatus("", "");
    clearAllFields();
});
