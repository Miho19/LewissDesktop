import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import type { Api } from './index.d'

// Custom APIs for renderer
const api: Api = {
  getStaffList: () => ipcRenderer.invoke('get-staff-list'),
  getFolder: (folderId) => ipcRenderer.invoke('get-folder', folderId),
  getProjectFile: (fileId) => ipcRenderer.invoke('get-project-file', fileId),
  getPricingSchedule: (blindType) => ipcRenderer.invoke('get-pricing-schedule', blindType),
  getAccessorySchedule: (blindType) => ipcRenderer.invoke('get-accessory-schedule', blindType),
  createWorksheetPDF: (worksheet) => ipcRenderer.invoke('create-worksheet-pdf', worksheet),
  openPDF: (fileName, pdfBase64) => ipcRenderer.invoke('open-base64-pdf', fileName, pdfBase64),
  getApplicationInformation: () => ipcRenderer.invoke('get-application-information'),
  writeWorksheetToSharePoint: (worksheet, file) =>
    ipcRenderer.invoke('write-worksheet-sharepoint', worksheet, file),
  writeWorksheetPDFToSharePoint: (worksheet, pdfBase64) =>
    ipcRenderer.invoke('write-worksheet-pdf-sharepoint', worksheet, pdfBase64),
  writeWorksheetPDFToOrder: (worksheet, pdfBase64) =>
    ipcRenderer.invoke('write-worksheet-pdf-orders', worksheet, pdfBase64),
  writeWorksheetPDFToPending: (worksheet, pdfBase64) =>
    ipcRenderer.invoke('write-worksheet-pdf-pending', worksheet, pdfBase64),
  getProcessFile: (fileId) => ipcRenderer.invoke('get-process-file', fileId),
  createInstallWorksheetPDF: (worksheet, file) =>
    ipcRenderer.invoke('create-install-worksheet-pdf', worksheet, file)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
