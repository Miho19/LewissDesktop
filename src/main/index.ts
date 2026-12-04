/// <reference types="electron-vite/node" />

import { app, shell, BrowserWindow, ipcMain } from 'electron'
import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import Icon from '../../resources/icon.png?asset'
import { GETStaff } from './http/GETStaff'
import { GETFolder } from './http/GETFolder'
import GETProjectfile from './http/GETProjectFile'
import type { Blind } from '@shared/types/blind/blind.types'
import { GETPricingSchedule } from './http/GETPricingSchedule'
import { GETAccessorySchedule } from './http/GETAccessorySchedule'
import { Worksheet } from '@shared/types/worksheet/Worksheet.types'

import fs from 'node:fs/promises'
import { ApplicationInformation } from '@shared/types/Application.types'
import { ProjectFile } from '@shared/types/Project.types'
import { POSTWorksheet } from '@main/http/POSTWorksheet'
import { POSTFileResponse } from '@shared/types/Folder.types'
import { POSTHistoryPDF, writePDFToDisk } from '@main/http/POSTHistoryPDF'
import { GETProcessFile } from '@main/http/GETProcessFile'
import { ProcessFile } from '@shared/types/process/Process.types'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { PDFResponse } from '@shared/types/pdf.types'
import { generateWorksheetPDFAsync } from '@main/worksheetPDF/generateWorksheetPDF'
import { generateInstallWorksheetPDFAsync } from '@main/installPDF/generateInstallWorksheetPDF'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { Icon } : {}),
    icon: Icon,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) mainWindow.webContents.openDevTools()

  mainWindow.on('ready-to-show', () => {
    mainWindow.maximize()
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

const log = true

ipcMain.handle('get-staff-list', async () => {
  try {
    const response = await GETStaff()
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('Failed to fetch staff list', { cause: error })
  }
})

ipcMain.handle('get-folder', async (_event, folderId: string) => {
  try {
    const response = await GETFolder(folderId)
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('failed to fetch folder', { cause: error })
  }
})

ipcMain.handle('get-project-file', async (_event, fileId: string) => {
  try {
    const response = await GETProjectfile(fileId)
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('failed to fetch project file', { cause: error })
  }
})

ipcMain.handle('get-pricing-schedule', async (_event, blindType: Blind) => {
  try {
    const response = await GETPricingSchedule(blindType)
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('failed to fetch pricing schedule', { cause: error })
  }
})

ipcMain.handle('get-accessory-schedule', async (_event, blindType: Blind) => {
  try {
    const response = await GETAccessorySchedule(blindType)
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('failed to fetch accessory schedule', { cause: error })
  }
})

ipcMain.handle('create-worksheet-pdf', async (_event, worksheet: Worksheet) => {
  try {
    const response = await generateWorksheetPDFAsync(worksheet)
    return { status: 'success', pdf: response }
  } catch (error) {
    if (error instanceof Error && log) console.error(error)
    return { status: 'failure', error: error as Error }
  }
})

ipcMain.handle('open-base64-pdf', async (_event, fileName: string, pdfBase64: string) => {
  try {
    const tempFile = path.join(app.getPath('temp'), `${fileName}.pdf`)
    await fs.writeFile(tempFile, pdfBase64, 'base64')
    await shell.openPath(tempFile)
  } catch (error) {
    if (error instanceof Error && log) console.error(error)
  }
})

ipcMain.handle('get-application-information', async () => {
  try {
    const applicationInformation: ApplicationInformation = {
      version: app.getVersion(),
      userName: process.env.USERNAME ?? 'User'
    }

    return applicationInformation
  } catch (error) {
    if (error instanceof Error && log) console.error(error)
    throw new Error('Failed to get application information', { cause: error })
  }
})

ipcMain.handle(
  'write-worksheet-sharepoint',
  async (_event, worksheet: Worksheet, file: ProjectFile | ProcessFile) => {
    try {
      const response = await POSTWorksheet(worksheet, file)
      return response
    } catch (error) {
      if (error instanceof Error && log) console.error(error)
      let errorMessage = 'failed to upload worksheet to share point'
      if (error instanceof Error) {
        errorMessage = error.message
      }

      const response: POSTFileResponse = {
        ok: false,
        filename: '',
        itemId: '',
        error: errorMessage,
        webUrl: ''
      }

      return response
    }
  }
)

ipcMain.handle(
  'write-worksheet-pdf-sharepoint',
  async (_event, worksheet: Worksheet, pdfBase64: string) => {
    try {
      const response = await POSTHistoryPDF(worksheet, pdfBase64)
      return response
    } catch (error) {
      if (error instanceof Error && log) console.error(error)
      let errorMessage = 'failed to write worksheet pdf to sharepoint'
      if (error instanceof Error) errorMessage = error.message

      const response: POSTFileResponse = {
        ok: false,
        filename: '',
        itemId: '',
        error: errorMessage,
        webUrl: ''
      }

      return response
    }
  }
)

ipcMain.handle(
  'write-worksheet-pdf-orders',
  async (_event, worksheet: Worksheet, pdfBase64: string) => {
    try {
      const fileName = await writePDFToDisk(worksheet, pdfBase64, 'order')

      const response: POSTFileResponse = {
        ok: true,
        filename: fileName,
        itemId: '',
        error: '',
        webUrl: ''
      }

      return response
    } catch (error) {
      if (error instanceof Error && log) console.error(error)
      let errorMessage = 'failed to write worksheet pdf to orders'
      if (error instanceof Error) errorMessage = error.message

      const response: POSTFileResponse = {
        ok: false,
        filename: '',
        itemId: '',
        error: errorMessage,
        webUrl: ''
      }

      return response
    }
  }
)

ipcMain.handle(
  'write-worksheet-pdf-pending',
  async (_event, worksheet: Worksheet, pdfBase64: string) => {
    try {
      const fileName = await writePDFToDisk(worksheet, pdfBase64, 'pending')

      const response: POSTFileResponse = {
        ok: true,
        filename: fileName,
        itemId: '',
        error: '',
        webUrl: ''
      }

      return response
    } catch (error) {
      if (error instanceof Error && log) console.error(error)
      let errorMessage = 'failed to write worksheet pdf to pending'
      if (error instanceof Error) errorMessage = error.message

      const response: POSTFileResponse = {
        ok: false,
        filename: '',
        itemId: '',
        error: errorMessage,
        webUrl: ''
      }

      return response
    }
  }
)

ipcMain.handle('get-process-file', async (_event, fileId: string) => {
  try {
    const response = await GETProcessFile(fileId)
    return response
  } catch (error) {
    if (error instanceof Error && log) console.error(error.message)
    throw new Error('failed to fetch process file', { cause: error })
  }
})

ipcMain.handle(
  'create-install-worksheet-pdf',
  async (_event, worksheet: InstallWorksheet, file: ProjectFile | ProcessFile) => {
    try {
      const response = await generateInstallWorksheetPDFAsync(worksheet, file)

      const pdfResponse: PDFResponse = {
        status: 'success',
        pdf: response
      }

      return pdfResponse
    } catch (error) {
      if (error instanceof Error && log) console.error(error)

      const message = error instanceof Error ? error.message : `${error}`

      const errorHandle: Error = {
        name: 'create install worksheet pdf',
        message
      }

      const pdfResponse: PDFResponse = {
        status: 'failure',
        error: errorHandle
      }

      return pdfResponse
    }
  }
)
