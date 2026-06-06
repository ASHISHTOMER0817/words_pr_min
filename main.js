import { app, BrowserWindow, screen, ipcMain } from "electron/main";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";

const hook = spawn("./keystroke/target/debug/keystroke.exe");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.whenReady().then(() => {
	const display = screen.getPrimaryDisplay();
	const { width } = display.workAreaSize;

	const win = new BrowserWindow({
		width: 50,
		height: 40,
		frame: false,
		alwaysOnTop: true,
		// transparent: true,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			contextIsolation: true,
		},
	});

	win.loadFile("index.html"); // loading index file
	win.setPosition(Math.floor(width / 2) - 40, 0); // setting the position of the window
	win.on("focus", () => {
		win.setOpacity(0.2);
	});

	win.on("blur", () => {
		win.setOpacity(1);
	});

	hook.stdout.on("data", (data) => {
		win.webContents.send("keypress");
	});

	// // win.webContents.openDevTools();
	// win.webContents.on("console-message", (event, level, message) => {
	// 	console.log("----------------" + message + "-------------------");
	// });
});
