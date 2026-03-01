const PROGRESS_KEY = 'cm_progress_v1';

const Progress = {
  defaultState() {
    return {
      xp: 0,
      level: 1,
      labLevels: {},
      achievements: {},
      acadSeen: [],
    };
  },

  get() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return this.defaultState();

      const parsed = JSON.parse(raw);
      return {
        ...this.defaultState(),
        ...parsed,
        labLevels: parsed?.labLevels || {},
        achievements: parsed?.achievements || {},
        acadSeen: Array.isArray(parsed?.acadSeen) ? parsed.acadSeen : [],
      };
    } catch (e) {
      return this.defaultState();
    }
  },

  save(data) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  },

  async syncProfile(data) {
    if (!window.electronAPI) return;

    try {
      await window.electronAPI.saveGameData({
        xp: data.xp,
        level: data.level,
      });
    } catch (e) {
      console.error('No se pudo sincronizar gameData:', e);
    }
  },

  completeLevel(levelId, xpEarned, stars, timeLeft) {
    const d = this.get();
    const prev = d.labLevels[levelId];
    const prevBestXp = prev?.xp || 0;

    if (!prev || stars > prev.stars || (stars === prev.stars && xpEarned > prev.xp)) {
      d.labLevels[levelId] = { stars, xp: xpEarned, bestTime: timeLeft };
    }

    if (!prev) {
      d.xp += xpEarned;
    } else if (xpEarned > prevBestXp) {
      d.xp += (xpEarned - prevBestXp);
    }

    d.level = Math.max(1, Math.floor(d.xp / 300) + 1);
    this.save(d);
    this.syncProfile(d);
    this.checkAchievements(d);
    return d;
  },

  unlock(achievementId) {
    const d = this.get();
    if (d.achievements[achievementId]?.unlocked) return false;

    d.achievements[achievementId] = {
      unlocked: true,
      date: new Date().toISOString(),
    };

    this.save(d);
    this.syncProfile(d);
    return true;
  },

  isUnlocked(id) {
    return !!this.get().achievements[id]?.unlocked;
  },

  markAcademySeen(moduleId) {
    const d = this.get();
    if (d.acadSeen.includes(moduleId)) return;

    d.acadSeen.push(moduleId);
    this.save(d);
    this.syncProfile(d);
    this.checkAchievements(d);
  },

  isLevelDone(id) {
    return !!this.get().labLevels[id];
  },

  getLevelStars(id) {
    return this.get().labLevels[id]?.stars || 0;
  },

  getLevelXP(id) {
    return this.get().labLevels[id]?.xp || 0;
  },

  calcStars(timeLeft, maxTime) {
    const pct = timeLeft / maxTime;
    if (pct > 0.6) return 3;
    if (pct > 0.25) return 2;
    return 1;
  },

  totalXP() {
    return this.get().xp;
  },

  checkAchievements(d) {
    let changed = false;
    const unlockIf = (id, condition) => {
      if (!d.achievements[id]?.unlocked && condition) {
        d.achievements[id] = { unlocked: true, date: new Date().toISOString() };
        changed = true;
      }
    };

    const labsCount = Object.keys(d.labLevels).length;

    unlockIf('primer_led', d.labLevels[1]);
    unlockIf('velocidad_ohm', Object.values(d.labLevels).some((l) => l.bestTime > 60));
    unlockIf('tres_estrellas', Object.values(d.labLevels).some((l) => l.stars >= 3));
    unlockIf('maratonista', labsCount >= 3);
    unlockIf('nivel5', d.labLevels[5]);
    unlockIf('nivel9', d.labLevels[9]);

    unlockIf('explorador', d.acadSeen.length >= 3);
    unlockIf('estudioso', d.acadSeen.length >= 10);
    unlockIf('teorico_practico', d.acadSeen.length > 0 && labsCount > 0);
    unlockIf('xp_500', d.xp >= 500);

    if (!changed) return;
    this.save(d);
    this.syncProfile(d);
  },
};

window.Progress = Progress;
