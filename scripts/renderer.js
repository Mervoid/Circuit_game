document.addEventListener('DOMContentLoaded', async () => {
    const gameData = await window.electronAPI.loadGameData();
    const settings = await window.electronAPI.loadSettings();
    
    updateUI(gameData, settings);
    
    setupNavigation();
    
    document.getElementById('exit').addEventListener('click', () => {
        window.close();
    });
});

function updateUI(gameData, settings) {
    const xpElement = document.querySelector('.xp-value');
    const levelElement = document.querySelector('.level');
    
    if (xpElement && levelElement) {
        const nextLevelXP = gameData.level * 1000;
        xpElement.textContent = `${gameData.xp}/${nextLevelXP} XP`;
        levelElement.textContent = `Nivel ${gameData.level}`;
        
        const xpBar = document.querySelector('.xp-bar');
        const progress = (gameData.xp / nextLevelXP) * 100;
        xpBar.style.width = `${Math.min(progress, 100)}%`;
    }
    
    if (settings.language === 'es') {
        document.documentElement.lang = 'es';
    } else {
        document.documentElement.lang = 'en';
    }
}

function setupNavigation() {
    const screens = {
        'academy-mode': 'academy-selection.html',
        'laboratory-mode': 'laboratory-selection.html',
        'component-pedia': 'components.html',
        'achievements': 'achievements.html',
        'settings': 'config.html'
    };
    
    Object.keys(screens).forEach(screenId => {
        const button = document.getElementById(screenId);
        if (button) {
            button.addEventListener('click', () => {
                window.location.href = screens[screenId];
            });
        }
    });
}

function dragElement(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    element.onmousedown = dragMouseDown;
    
    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }
    
    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }
    
    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}