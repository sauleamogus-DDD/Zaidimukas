const { app, BrowserWindow } = require('electron');
const path = require('path');

// Keep a global reference of the window object to prevent it from being 
// closed automatically when the JavaScript object is garbage collected.
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "zaidimukas",
    // This shows the icon in the taskbar and top-left corner
    icon: path.join(__dirname, 'icon.ico'), 
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      // Helps prevent a white flash when the game is loading
      backgroundColor: '#000000' 
    }
  });

  win.maximize(); 
  win.setMenuBarVisibility(false);
  win.loadFile('index.html');

  // Emitted when the window is closed.
  win.on('closed', () => {
    win = null;
  });
}

// Start the app
app.whenReady().then(() => {
  createWindow();

  // Mac specific: Re-create window if dock icon is clicked (and no windows open)
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});