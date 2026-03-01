document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.module-card').forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = 'academy-content.html';
        });
    });
});
