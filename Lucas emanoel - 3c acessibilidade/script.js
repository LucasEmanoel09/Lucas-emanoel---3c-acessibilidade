let isLargeText = false;
let isHighContrast = false;

function toggleAccessibility() {
    const body = document.body;

    // Alterna o aumento de texto
    if (!isLargeText) {
        body.classList.add("large-text");
        isLargeText = true;
    } else {
        body.classList.remove("large-text");
        isLargeText = false;
    }

    // Alterna o contraste alto
    if (!isHighContrast) {
        body.classList.add("high-contrast");
        isHighContrast = true;
    } else {
        body.classList.remove("high-contrast");
        isHighContrast = false;
    }
}
