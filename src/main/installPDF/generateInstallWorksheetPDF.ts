import { createInstallWorksheetContentAsync } from '@main/installPDF/createInstallWorksheetContent'
import { getPageNumberText } from '@main/worksheetPDF/generateWorksheetPDF'
import { createPDFDocumentAsync } from '@main/worksheetPDF/pdfMake'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { TDocumentDefinitions, TDocumentInformation } from 'pdfmake/interfaces'

export async function generateInstallWorksheetPDFAsync(
  worksheet: InstallWorksheet,
  file: ProjectFile | ProcessFile
) {
  const content = await createInstallWorksheetContentAsync(worksheet, file)
  const metaData = getDocumentMetaData(worksheet)

  const document: TDocumentDefinitions = {
    content: content,
    info: metaData,
    pageOrientation: 'landscape',
    defaultStyle: { font: 'Roboto' },
    footer: (currentPage, pageCount) => {
      return getPageNumberText(currentPage, pageCount)
    }
  }

  const pdfDoc = await createPDFDocumentAsync(document)
  const base64 = await pdfDoc.getBase64()

  return base64
}

function getDocumentMetaData(worksheet: InstallWorksheet) {
  const meta: TDocumentInformation = {
    title: getDocumentTitle(worksheet),
    author: getCurrentUser(),
    creator: 'lewiss-processing'
  }

  return meta
}

function getDocumentTitle(worksheet: InstallWorksheet) {
  const { customer } = worksheet
  const { customerName, reference } = customer

  return `${customerName}-${reference}`
}

function getCurrentUser() {
  const currentUser = process.env.USERNAME
  if (currentUser == null) return 'unknown'

  return currentUser
}
