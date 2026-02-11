function initPhoneInput() {
  const phoneInput = document.getElementById("phoneMask");

  if (!phoneInput) return;

  phoneInput.placeholder = "Ваш Телефон";

  phoneInput.addEventListener("focus", function () {
    if (!this.value.trim()) {
      this.value = "+7 (";
    }
  });

  phoneInput.addEventListener("blur", function () {
    if (this.value === "+7 (") {
      this.value = "";
    }
  });

  phoneInput.addEventListener("input", function (e) {
    let value = this.value.replace(/\D/g, "");

    if (value.length > 11) {
      value = value.substring(0, 11);
    }

    if (value.length > 0) {
      if (value[0] === "8") {
        value = "7" + value.slice(1);
      } else if (value[0] !== "7") {
        value = "7" + value;
      }
    }

    let formatted = "";

    if (value.length > 0) {
      formatted = "+7";

      if (value.length > 1) {
        formatted += " (" + value.slice(1, 4);
      }

      if (value.length >= 4) {
        formatted += ") " + value.slice(4, 7);
      }

      if (value.length >= 7) {
        formatted += "-" + value.slice(7, 9);
      }

      if (value.length >= 9) {
        formatted += "-" + value.slice(9, 11);
      }
    }

    const result = formatted.split("");
    for (let i = 0; i < result.length; i++) {
      if (/\d/.test(result[i])) {
      } else if (i > 3 && [" ", "(", ")", "-"].includes(result[i])) {
      } else {
        if (result[i] !== "+" && result[i] !== "7" && ![" ", "(", ")", "-"].includes(result[i])) {
          result[i] = "_";
        }
      }
    }

    const template = "+7 (___) ___-__-__";
    let finalResult = "";
    let digitIndex = 0;

    for (let i = 0; i < template.length; i++) {
      if (template[i] === "_") {
        if (digitIndex < value.length - 1) {
          finalResult += value[digitIndex + 1];
          digitIndex++;
        } else {
          finalResult += "_";
        }
      } else {
        finalResult += template[i];
      }
    }

    this.value = finalResult;

    setTimeout(() => {
      const firstUnderscore = this.value.indexOf("_");
      if (firstUnderscore !== -1) {
        this.setSelectionRange(firstUnderscore, firstUnderscore);
      } else {
        this.setSelectionRange(this.value.length, this.value.length);
      }
    }, 0);
  });

  phoneInput.addEventListener("keydown", function (e) {
    if (e.key === "Backspace") {
      const cursorPos = this.selectionStart;

      if (cursorPos > 0 && [" ", "(", ")", "-"].includes(this.value[cursorPos - 1])) {
        e.preventDefault();
        this.setSelectionRange(cursorPos - 1, cursorPos - 1);
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initPhoneInput();
});
