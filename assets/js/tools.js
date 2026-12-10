/* =========================================
   Ororaiss — tools.js
   ========================================= */

function setResult(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = html;
  el.classList.remove("empty");
}

/* ---------- Kalkulator ---------- */
function initCalculator() {
  const display = document.getElementById("calc-display");
  const buttons = document.querySelectorAll(".calc-btn");
  let current = "0";

  function render() {
    display.textContent = current;
  }

  buttons.forEach((btn) => {
    const action = btn.dataset.action;
    btn.addEventListener("click", () => {
      if (action === "clear") {
        current = "0";
      } else if (action === "delete") {
        current = current.length > 1 ? current.slice(0, -1) : "0";
      } else if (action === "equals") {
        try {
          current = String(eval(current.replace(/[^0-9.+\-*/() ]/g, "")));
        } catch (e) {
          current = "Error";
        }
      } else {
        current = current === "0" || current === "Error" ? action : current + action;
      }
      render();
    });
  });
  render();
}

/* ---------- Konverter suhu ---------- */
function initTempConverter() {
  const from = document.getElementById("temp-from");
  const to = document.getElementById("temp-to");
  const value = document.getElementById("temp-value");
  const result = document.getElementById("temp-result");

  function convert(val, fromUnit, toUnit) {
    // Konversi ke Celsius dulu
    let c;
    if (fromUnit === "C") c = val;
    else if (fromUnit === "F") c = (val - 32) * (5 / 9);
    else if (fromUnit === "K") c = val - 273.15;

    let r;
    if (toUnit === "C") r = c;
    else if (toUnit === "F") r = c * (9 / 5) + 32;
    else if (toUnit === "K") r = c + 273.15;

    return r;
  }

  function update() {
    const v = parseFloat(value.value);
    if (isNaN(v)) {
      setResult("temp-result", "");
      return;
    }
    const r = convert(v, from.value, to.value);
    setResult(
      "temp-result",
      `<code>${v.toLocaleString("id-ID")}° ${from.options[from.selectedIndex].text} = ${r.toFixed(2).toLocaleString("id-ID")}° ${to.options[to.selectedIndex].text}</code>`
    );
  }

  [from, to, value].forEach((el) => el.addEventListener("input", update));
  update();
}

/* ---------- Penghitung kata ---------- */
function initWordCounter() {
  const input = document.getElementById("wc-text");
  const wordsEl = document.getElementById("wc-words");
  const charsEl = document.getElementById("wc-chars");

  function update() {
    const text = input.value;
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const chars = text.length;
    wordsEl.textContent = words.toLocaleString("id-ID");
    charsEl.textContent = chars.toLocaleString("id-ID");
  }

  input.addEventListener("input", update);
  update();
}

/* ---------- Generator kata sandi ---------- */
function initPasswordGenerator() {
  const lengthEl = document.getElementById("pw-length");
  const upperEl = document.getElementById("pw-upper");
  const lowerEl = document.getElementById("pw-lower");
  const numEl = document.getElementById("pw-number");
  const symEl = document.getElementById("pw-symbol");
  const resultEl = document.getElementById("pw-result");
  const btn = document.getElementById("pw-generate");

  const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LOWER = "abcdefghijklmnopqrstuvwxyz";
  const NUM = "0123456789";
  const SYM = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  function generate() {
    let pool = "";
    if (upperEl.checked) pool += UPPER;
    if (lowerEl.checked) pool += LOWER;
    if (numEl.checked) pool += NUM;
    if (symEl.checked) pool += SYM;

    if (pool === "") {
      setResult("pw-result", "Pilih minimal satu tipe karakter.");
      return;
    }

    const n = parseInt(lengthEl.value, 10) || 12;
    let pw = "";
    for (let i = 0; i < n; i++) {
      pw += pool[Math.floor(Math.random() * pool.length)];
    }
    setResult("pw-result", `<code>${pw}</code>`);
  }

  btn.addEventListener("click", generate);
  [lengthEl, upperEl, lowerEl, numEl, symEl].forEach((el) => {
    el.addEventListener("change", generate);
  });
  generate();
}

/* ---------- Cek palindrom ---------- */
function initPalindrome() {
  const input = document.getElementById("pal-text");
  const btn = document.getElementById("pal-check");
  const result = document.getElementById("pal-result");

  function check() {
    const raw = input.value;
    const cleaned = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    const isPal = cleaned.length > 0 && cleaned === reversed;

    if (raw.trim() === "") {
      setResult("pal-result", "");
      return;
    }

    if (isPal) {
      setResult(
        "pal-result",
        '<span style="color:var(--success); font-weight:700">✓ Palindrom!</span> Kalimat ini sama dibaca dari depan maupun belakang.'
      );
    } else {
      setResult(
        "pal-result",
        '<span style="color:var(--danger); font-weight:700">✗ Bukan palindrom.</span>'
      );
    }
  }

  btn.addEventListener("click", check);
  input.addEventListener("input", () => {
    if (input.value.trim() === "") setResult("pal-result", "");
  });
}

/* Inisialisasi tool yang ada di halaman ini */
function initToolsOnPage() {
  if (document.getElementById("calc-display")) initCalculator();
  if (document.getElementById("temp-value")) initTempConverter();
  if (document.getElementById("wc-text")) initWordCounter();
  if (document.getElementById("pw-generate")) initPasswordGenerator();
  if (document.getElementById("pal-check")) initPalindrome();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initToolsOnPage);
} else {
  initToolsOnPage();
}
