
const button = document.getElementById("openLetter");
const letter = document.getElementById("letter");

button.addEventListener("click", () => {
    const isOpen = letter.classList.toggle("show");

    button.textContent = isOpen ? "Cerrar" : "Abrir";

    if (isOpen) {
        setTimeout(() => {
            letter.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 300);
    }
});
