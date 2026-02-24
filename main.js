const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "Al_Muoaqar Laboratories PDF",
    icon: path.join(__dirname, "public", "images", "projectLogo.ico"),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      zoomFactor: 1.0,
    },
  });

  mainWindow.setMenuBarVisibility(false);

  mainWindow.maximize();

  const getFontBuffer = () => {
    let fontPath;
    if (!app.isPackaged) {
      fontPath = path.join(
        process.cwd(),
        "public",
        "fonts",
        "arabic",
        "Cairo-Bold.ttf",
      );
    } else {
      fontPath = path.join(
        __dirname,
        "out",
        "fonts",
        "arabic",
        "Cairo-Bold.ttf",
      );
    }

    return fs.readFileSync(fontPath);
  };

  if (!app.isPackaged) {
    mainWindow.loadURL("http://localhost:3000");
  } else {
    const indexPath = path.join(__dirname, "out", "index.html");
    mainWindow.loadFile(indexPath);
  }
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
