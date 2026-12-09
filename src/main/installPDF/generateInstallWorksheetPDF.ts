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

  const lewissLogo = await import('../../../resources/lewissLogoBlack.png?inline')
  const logoString = lewissLogo.default

  const document: TDocumentDefinitions = {
    content: content,
    info: metaData,
    pageOrientation: 'landscape',
    defaultStyle: { font: 'Roboto' },
    pageMargins: [40, 40, 40, 80],
    footer: (currentPage, pageCount) => ({
      margin: [40, 10, 40, 10],
      columns: [
        { text: getCurrentPageText(currentPage, pageCount), margin: [0, 8, 0, 0], fontSize: 9 },
        { image: logoString, fit: [70, 70], alignment: 'right' }
      ]
    })
  }

  const pdfDoc = await createPDFDocumentAsync(document)
  const base64 = await pdfDoc.getBase64()

  return base64
}

function getCurrentPageText(currentPage: number, pageCount: number) {
  if (pageCount === 1) return ' '
  return `${currentPage}/${pageCount}`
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
