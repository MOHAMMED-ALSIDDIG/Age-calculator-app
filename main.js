// =====================
// INPUTS
// =====================
const inputDay = document.getElementById("input_day");
const inputMonth = document.getElementById("input_month");
const inputYear = document.getElementById("input_year");

// =====================
// ERRORS
// =====================
const errorDay = document.querySelector(".errorDay");
const errorMonth = document.querySelector(".errorMonth");
const errorYear = document.querySelector(".errorYear");

// =====================
// OUTPUTS
// =====================
const outputDay = document.getElementById("output_day");
const outputMonth = document.getElementById("output_month");
const outputYear = document.getElementById("output_year");

// =====================
// VALIDATION FUNCTIONS
// =====================
function validateDay() {
    const day = Number(inputDay.value);

    if (inputDay.value.trim() === "") {
        errorDay.textContent = "This field is required";
        return false;
    }

    if (day < 1 || day > 31) {
        errorDay.textContent = "Must be a valid day";
        return false;
    }

    errorDay.textContent = "";
    return true;
}

function validateMonth() {
    const month = Number(inputMonth.value);

    if (inputMonth.value.trim() === "") {
        errorMonth.textContent = "This field is required";
        return false;
    }

    if (month < 1 || month > 12) {
        errorMonth.textContent = "Must be a valid month";
        return false;
    }

    errorMonth.textContent = "";
    return true;
}

function validateYear() {
    const year = Number(inputYear.value);
    const currentYear = new Date().getFullYear();

    if (inputYear.value.trim() === "") {
        errorYear.textContent = "This field is required";
        return false;
    }

    if (
        year < 1 ||
        year > currentYear ||
        inputYear.value.length !== 4
    ) {
        errorYear.textContent = "Must be a valid year";
        return false;
    }

    errorYear.textContent = "";
    return true;
}

// =====================
// LIVE VALIDATION
// =====================
inputDay.addEventListener("input", validateDay);
inputMonth.addEventListener("input", validateMonth);
inputYear.addEventListener("input", validateYear);

// =====================
// SUBMIT
// =====================
const btnSubmit = document.getElementById("btn_submit");

btnSubmit.addEventListener("click", (e) => {
    e.preventDefault();

    const isValid =
        validateDay() &&
        validateMonth() &&
        validateYear();

    const labels = document.querySelectorAll("label");

    if (isValid) {
        labels.forEach(label => {
            label.style.color = "";
        });

        Calculate();
        btnSubmit.style.backgroundColor='black';
    } else {
        labels.forEach(label => {
            label.style.color = "#FF5959";
        });
    }
});

// =====================
// AGE CALCULATION
// =====================
function Calculate() {
    const day = Number(inputDay.value);
    const month = Number(inputMonth.value);
    const year = Number(inputYear.value);

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    // Extra validation for impossible dates
    if (
        birthDate.getDate() !== day ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getFullYear() !== year
    ) {
        errorDay.textContent = "Must be a valid date";
        return;
    }

    let yearOut = today.getFullYear() - birthDate.getFullYear();
    let monthOut = today.getMonth() - birthDate.getMonth();
    let dayOut = today.getDate() - birthDate.getDate();

    if (dayOut < 0) {
        monthOut--;

        const daysInPreviousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        dayOut += daysInPreviousMonth;
    }

    if (monthOut < 0) {
        yearOut--;
        monthOut += 12;
    }

    animateNumber(outputYear, yearOut);
    animateNumber(outputMonth, monthOut);
    animateNumber(outputDay, dayOut);
}

// =====================
// ANIMATION
// =====================
function animateNumber(element, finalNumber) {
    let currentNumber = 0;
    const duration = 700;
    const steps = 20;
    const increment = finalNumber / steps;
    const speed = duration / steps;

    const counter = setInterval(() => {
        currentNumber += increment;

        if (currentNumber >= finalNumber) {
            element.textContent = finalNumber;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(currentNumber);
        }
    }, speed);
}