import {
  getInstallWorksheetBlindTable,
  getInstallWorksheetBlindTitle
} from '@main/installPDF/getBlindInformation'
import { getCustomerHeaderAsync } from '@main/installPDF/getCustomerHeader'
import {
  getInstallWorksheetExtraList,
  shouldInstallWorksheetExtraListBeDisplayed
} from '@main/installPDF/getInstallWorksheetExtraList'
import { getInstallWorksheetInformation } from '@main/installPDF/getInstallWorksheetInformation'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Content } from 'pdfmake'

export async function createInstallWorksheetContentAsync(
  worksheet: InstallWorksheet,
  file: ProjectFile | ProcessFile
) {
  const content: Content[] = []

  const { customer, windowTableEntryList } = worksheet

  if (windowTableEntryList.length === 0) throw new Error(`Window table entry list is empty`)

  const customerHeader = await getCustomerHeaderAsync(customer, worksheet, file)
  content.push(customerHeader)

  const worksheetContent = getInstallWorksheetInformation(worksheet)
  content.push(worksheetContent)

  // Page Break
  content.push({ text: '', pageBreak: 'after' })

  const blindTitle = getInstallWorksheetBlindTitle(worksheet)
  content.push(blindTitle)

  const blindTable = getInstallWorksheetBlindTable(worksheet)
  content.push(blindTable)

  if (shouldInstallWorksheetExtraListBeDisplayed(worksheet)) {
    // Page Break
    content.push({
      text: 'Accessories',
      pageBreak: 'before',
      marginBottom: 15,
      fontSize: 28,
      bold: true,
      noWrap: true
    })
    const extraList = getInstallWorksheetExtraList(worksheet)
    content.push(extraList)
  }

  return content
}
