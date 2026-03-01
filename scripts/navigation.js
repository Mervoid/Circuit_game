document.addEventListener('DOMContentLoaded', () => {
    const exitBtn = document.getElementById('exit-btn');
    if (exitBtn) {
        exitBtn.addEventListener('click', () => {
            window.close();
        });
    }

    const xpValues = document.querySelectorAll('.xp-value');
    xpValues.forEach(el => {
        if (el.textContent === '850') {
            // ya está
        }
    });
});