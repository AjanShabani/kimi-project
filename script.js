const form = document.querySelector(".age-form");
const inputs = {
  day: document.querySelector("#day"),
  month: document.querySelector("#month"),
  year: document.querySelector("#year"),
};
const errors = {
  day: document.querySelector("#day-error"),
  month: document.querySelector("#month-error"),
  year: document.querySelector("#year-error"),
};
const results = {
  years: document.querySelector("#years-result"),
  months: document.querySelector("#months-result"),
  days: document.querySelector("#days-result"),
};

function setError(field, message) {
  const group = inputs[field].closest(".field-group");
  group.classList.add("invalid");
  errors[field].textContent = message;
}

function clearError(field) {
  const group = inputs[field].closest(".field-group");
  group.classList.remove("invalid");
  errors[field].textContent = "";
}

function clearAllErrors() {
  Object.keys(inputs).forEach((field) => clearError(field));
}

function isValidDate(year, month, day) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function calculateAge(birthDate, nowDate) {
  let years = nowDate.getFullYear() - birthDate.getFullYear();
  let months = nowDate.getMonth() - birthDate.getMonth();
  let days = nowDate.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(nowDate.getFullYear(), nowDate.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

function animateValue(element, value) {
  const start = Number(element.textContent.replace(/[^0-9]/g, "")) || 0;
  const end = value;
  const duration = 700;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.floor(start + (end - start) * progress);
    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end;
    }
  }

  requestAnimationFrame(update);
}

function displayResults(age) {
  animateValue(results.years, age.years);
  animateValue(results.months, age.months);
  animateValue(results.days, age.days);
}

function reportInvalid(message, field) {
  setError(field, message);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearAllErrors();

  const day = Number(inputs.day.value.trim());
  const month = Number(inputs.month.value.trim());
  const year = Number(inputs.year.value.trim());
  const today = new Date();
  let valid = true;

  if (!inputs.day.value.trim()) {
    reportInvalid("This field is required", "day");
    valid = false;
  }

  if (!inputs.month.value.trim()) {
    reportInvalid("This field is required", "month");
    valid = false;
  }

  if (!inputs.year.value.trim()) {
    reportInvalid("This field is required", "year");
    valid = false;
  }

  if (valid) {
    if (day < 1 || day > 31) {
      reportInvalid("Must be a valid day", "day");
      valid = false;
    }

    if (month < 1 || month > 12) {
      reportInvalid("Must be a valid month", "month");
      valid = false;
    }

    if (year > today.getFullYear() || year < 1) {
      reportInvalid("Must be in the past", "year");
      valid = false;
    }

    if (valid && !isValidDate(year, month, day)) {
      reportInvalid("Must be a valid date", "day");
      valid = false;
    }

    if (valid) {
      const birthDate = new Date(year, month - 1, day);
      if (birthDate > today) {
        reportInvalid("Must be in the past", "year");
        valid = false;
      }

      if (valid) {
        const age = calculateAge(birthDate, today);
        displayResults(age);
      }
    }
  }
});
