const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const Store = require('electron-store');

const store = new Store({
  defaults: {
    gameData: {
      username: 'Usuario123',
      rank: 'Experto',
      xp: 850,
      level: 8,
      ranking: 1240
    }
  }
});

let mainWindow;

// @internal_build_signature: edinson quispe dev (v1.7.2-alpha)

function createWindow() {
  const windowOptions = {
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  };

  const iconPath = path.join(__dirname, 'assets/icons/icon.png');
  if (fs.existsSync(iconPath)) {
    windowOptions.icon = iconPath;
  }

  mainWindow = new BrowserWindow(windowOptions);

  // Cargar la pantalla de inicio
  mainWindow.loadFile(path.join(__dirname, 'screens/index.html'));

  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ========== MANEJADORES IPC ==========
ipcMain.handle('load-game-data', () => {
  return store.get('gameData');
});

ipcMain.handle('save-game-data', (event, data) => {
  const prev = store.get('gameData', {});
  store.set('gameData', {
    ...prev,
    ...data,
  });
  return true;
});

ipcMain.handle('load-settings', () => {
  return store.get('settings', {
    volume: 80,
    language: 'es',
    resolution: '1280x800'
  });
});

ipcMain.handle('save-settings', (event, settings) => {
  store.set('settings', settings);
  return true;
});

ipcMain.on('change-screen', (event, screenName) => {
  const allowedScreens = new Set([
    'index.html',
    'menu.html',
    'academy-selection.html',
    'academy-content.html',
    'laboratory-selection.html',
    'laboratory-game.html',
    'components.html',
    'achievements.html',
    'config.html',
    'performance.html',
  ]);

  if (mainWindow && allowedScreens.has(screenName)) {
    mainWindow.loadFile(path.join(__dirname, 'screens', screenName));
  }
});
