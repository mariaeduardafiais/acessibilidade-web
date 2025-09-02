let fontSize = 16;

document.getElementById("accessibility-btn").addEventListener("click", () => {
    const menu = document.getElementById("accessibility-menu");
    menu.classList.toggle("hidden");
});

function increaseFont() {
    fontSize += 2;
    document.body.style.fontSize = fontSize + "px";
}

function decreaseFont() {
    if (fontSize > 10) {
        fontSize -= 2;
        document.body.style.fontSize = fontSize + "px";
    }
}

function toggleContrast() {
    document.body.classList.toggle("high-contrast");
}
