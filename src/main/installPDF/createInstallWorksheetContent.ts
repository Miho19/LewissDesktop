import { getCustomerHeaderAsync } from '@main/installPDF/getCustomerHeader'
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

  const { blindType, customer, windowTableEntryList, installInstructions } = worksheet

  if (windowTableEntryList.length === 0) throw new Error(`Window table entry list is empty`)

  const customerHeader = await getCustomerHeaderAsync(customer, worksheet, file)
  content.push(customerHeader)

  const worksheetContent = getInstallWorksheetInformation(worksheet)
  content.push(worksheetContent)

  return content
}
