const button = document.getElementById('openLetter');
const letter = document.getElementById('letter');

button.addEventListener('click', () => {
    const opened = letter.classList.toggle('show');

    button.textContent = opened
        ? 'Cerrar mi carta'
        : 'Abrir mi carta';

    if (opened) {
        setTimeout(() => {
            letter.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300);
    }
});
