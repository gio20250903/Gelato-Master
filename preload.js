const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('electron', {
  saveFile: (args) => ipcRenderer.invoke('save-file', args)
});
