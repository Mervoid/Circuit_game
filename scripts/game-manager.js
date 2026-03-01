class GameManager {
    constructor() {
        this.xp = 0;
        this.level = 1;
        this.meta = {};
    }
    async addXP(amount) {
        this.xp += amount;
        while (this.xp >= this.level * 1000) {
            this.xp -= this.level * 1000;
            this.level++;
        }
        await this.save();
    }

    async load() {
        if (!window.electronAPI) return;
        const data = await window.electronAPI.loadGameData();
        this.xp = Number(data?.xp ?? 0);
        this.level = Number(data?.level ?? 1);
        this.meta = {
            username: data?.username,
            rank: data?.rank,
            ranking: data?.ranking
        };
    }

    async save() {
        if (!window.electronAPI) return;
        await window.electronAPI.saveGameData({
            ...this.meta,
            xp: this.xp,
            level: this.level
        });
    }
}

window.gameManager = new GameManager();

if (window.electronAPI) {
    window.gameManager.load().catch((err) => {
        console.error('No se pudo cargar gameData:', err);
    });
}
