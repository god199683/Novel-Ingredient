const { app, BrowserWindow, shell } = require('electron')
const path = require('path')
function createWindow() {
  const win = new BrowserWindow({ width: 1320, height: 900, minWidth: 980, minHeight: 680, backgroundColor: '#f7f5ec', title: 'Novel Ingredient', webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false } })
  win.loadFile(path.join(__dirname, 'dist', 'index.html'))
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' } })
}
app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() })
