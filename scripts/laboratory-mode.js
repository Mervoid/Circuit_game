document.addEventListener('DOMContentLoaded', () => {
    const components = document.querySelectorAll('.component');
    components.forEach(el => {
        el.addEventListener('mousedown', () => {
            if (typeof dragElement === 'function') {
                dragElement(el);
            }
        });
    });

    const completeBtn = document.getElementById('complete-lab');
    if (completeBtn) {
        completeBtn.addEventListener('click', async () => {
            if (window.gameManager) {
                await window.gameManager.addXP(200);
            }
            alert('Laboratorio completado +200 XP');
            window.location.href = 'index.html';
        });
    }
});
