const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveGameData: (data) => ipcRenderer.invoke('save-game-data', data),
  loadGameData: () => ipcRenderer.invoke('load-game-data'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  loadSettings: () => ipcRenderer.invoke('load-settings'),
  changeScreen: (screenName) => {
    ipcRenderer.send('change-screen', screenName);
  }
});