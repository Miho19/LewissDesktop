import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Content } from 'pdfmake'

// title
// table

export function getInstallWorksheetBlindTitle(worksheet: InstallWorksheet) {
  const { blindType } = worksheet

  const content: Content = {
    text: `${blindType}`,
    bold: true,
    fontSize: 20,
    noWrap: true
  }

  return content
}

export function getInstallWorksheetBlindTable(worksheet: InstallWorksheet) {
  const content: Content = {
    text: ''
  }

  return content
}
