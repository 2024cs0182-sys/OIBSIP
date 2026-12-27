
/* =========================================
   TEMPORA - TEMPERATURE CONVERTER
   JavaScript Functionality
========================================= */

// 1. GET HTML ELEMENTS

const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");

const convertButton = document.getElementById("convertButton");
const resetButton = document.getElementById("resetButton");

const errorMessage = document.getElementById("errorMessage");
const emptyState = document.getElementById("emptyState");
const resultsSection = document.getElementById("resultsSection");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");


// 2. ABSOLUTE ZERO CONSTANT

const ABSOLUTE_ZERO_CELSIUS = -273.15;


// 3. SHOW ERROR MESSAGE

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.add("show");

    resultsSection.classList.remove("show");

    emptyState.style.display = "block";

}


// 4. CLEAR ERROR MESSAGE

function clearError() {

    errorMessage.textContent = "";

    errorMessage.classList.remove("show");

}


// 5. FORMAT TEMPERATURE VALUES

function formatTemperature(value) {

    if (Math.abs(value) < 0.0000001) {
        value = 0;
    }

    return Number(value.toFixed(2)).toString();

}


// 6. CONVERT INPUT TO CELSIUS

function convertToCelsius(value, unit) {

    switch (unit) {

        case "C":
            return value;

        case "F":
            return (value - 32) * 5 / 9;

        case "K":
            return value - 273.15;

        default:
            return NaN;

    }

}


// 7. CONVERT CELSIUS TO FAHRENHEIT

function convertToFahrenheit(celsius) {

    return (celsius * 9 / 5) + 32;

}


// 8. CONVERT CELSIUS TO KELVIN

function convertToKelvin(celsius) {

    return celsius + 273.15;

}


// 9. DISPLAY CONVERSION RESULTS

function displayResults(celsius, fahrenheit, kelvin) {

    celsiusResult.textContent =
        formatTemperature(celsius) + " °C";

    fahrenheitResult.textContent =
        formatTemperature(fahrenheit) + " °F";

    kelvinResult.textContent =
        formatTemperature(kelvin) + " K";

    resultsSection.classList.add("show");

    emptyState.style.display = "none";

}


// 10. MAIN CONVERSION FUNCTION

function convertTemperature() {

    clearError();

    const rawValue = temperatureInput.value.trim();

    const selectedUnit = unitSelect.value;


    // Check empty input

    if (rawValue === "") {

        showError("Please enter a temperature value.");

        temperatureInput.focus();

        return;

    }


    // Check numeric input

    const inputValue = Number(rawValue);

    if (!Number.isFinite(inputValue)) {

        showError("Invalid input! Please enter a valid number.");

        temperatureInput.focus();

        return;

    }


    // Convert input into Celsius first

    const celsius = convertToCelsius(inputValue, selectedUnit);


    // Check valid conversion

    if (!Number.isFinite(celsius)) {

        showError("Please select a valid temperature unit.");

        return;

    }


    // Check absolute zero

    if (celsius < ABSOLUTE_ZERO_CELSIUS - 0.0000001) {

        showError(
            "Temperature cannot be below absolute zero (-273.15 °C)."
        );

        temperatureInput.focus();

        return;

    }


    // Calculate all three temperatures

    const fahrenheit = convertToFahrenheit(celsius);

    const kelvin = convertToKelvin(celsius);


    // Display results

    displayResults(celsius, fahrenheit, kelvin);

}


// 11. RESET CONVERTER

function resetConverter() {

    temperatureInput.value = "";

    unitSelect.value = "C";

    clearError();

    resultsSection.classList.remove("show");

    emptyState.style.display = "block";

    celsiusResult.textContent = "--";

    fahrenheitResult.textContent = "--";

    kelvinResult.textContent = "--";

    temperatureInput.focus();

}


// 12. BUTTON EVENT LISTENERS

convertButton.addEventListener("click", convertTemperature);

resetButton.addEventListener("click", resetConverter);


// 13. ENTER KEY SUPPORT

temperatureInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        convertTemperature();

    }

});


// 14. CLEAR ERROR WHEN USER CHANGES INPUT

temperatureInput.addEventListener("input", function() {

    clearError();

});

unitSelect.addEventListener("change", function() {

    clearError();

});