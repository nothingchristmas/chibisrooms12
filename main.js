const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
    // Создаем окно приложения
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
        },
        backgroundColor: '#f1f5f9',
        title: 'Переговорные Chibbis',
        show: false
    });

    // Загружаем ваш index.html
    mainWindow.loadFile('index.html');

    // Показываем окно после загрузки
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Создаем меню
    createMenu();

    // Открываем DevTools (F12) - можно закомментировать для продакшена
    // mainWindow.webContents.openDevTools();
}

function createMenu() {
    const template = [{
            label: 'Файл',
            submenu: [{
                    label: 'Обновить',
                    accelerator: 'CmdOrCtrl+R',
                    click: () => {
                        if (mainWindow) mainWindow.reload();
                    }
                },
                {
                    label: 'Инструменты разработчика',
                    accelerator: 'F12',
                    click: () => {
                        if (mainWindow) mainWindow.webContents.openDevTools();
                    }
                },
                {
                    type: 'separator'
                },
                {
                    label: 'Выход',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Вид',
            submenu: [{
                label: 'Полноэкранный режим',
                accelerator: 'F11',
                click: () => {
                    if (mainWindow) {
                        mainWindow.setFullScreen(!mainWindow.isFullScreen());
                    }
                }
            }]
        },
        {
            label: 'Помощь',
            submenu: [{
                label: 'О программе',
                click: () => {
                    dialog.showMessageBox({
                        type: 'info',
                        title: 'О программе',
                        message: '📅 Переговорные Chibbis',
                        detail: 'Версия: 1.0.0\n\nПриложение для управления переговорными комнатами.'
                    });
                }
            }]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

// Запуск приложения
app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// Закрытие приложения
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});