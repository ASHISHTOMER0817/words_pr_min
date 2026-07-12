const { contextBridge, ipcRenderer } = require( "electron/renderer");

contextBridge.exposeInMainWorld("electronAPI", {
    onKeypress: (callback) => ipcRenderer.on("keypress", () => callback()),
    sendWPM: (WPM) => ipcRenderer.send("wpm-update", WPM)
});


