document.addEventListener("keydown", function (event) {
    const key = event.key;
    const display = document.getElementById("display");
    // Numbers
    if (!isNaN(key)) {
        display.value += key;
    }
    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        display.value += key;
    }
    // Enter = Calculate
    else if (key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }
    // Clear
    else if (key === "Backspace" || key === "Delete") {
        display.value = "";
    }
});