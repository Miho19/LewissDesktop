import ToastMessage from '@/components/toastMessage/ToastMessage'
import { preProcessAsync } from '@/utility/process/tableEntry/shared/preProcess'
import { getInstallWorksheetAsync } from '@/utility/process/worksheet/getInstallWorksheet'
import { uploadInstallWorksheet } from '@/utility/process/worksheet/uploadWorksheet'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function SubmitInstallWorksheet(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const preProcessedWindowTableEntryList = await preProcessAsync(windowTableEntryList)

  const installWorksheet = await getInstallWorksheetAsync(
    preProcessedWindowTableEntryList,
    processSheetInputValue,
    file
  )

  const createPDFResponse = await uploadInstallWorksheet(installWorksheet, file)
  if (createPDFResponse.status === 'failure') {
    throw new Error(createPDFResponse.error.message)
  }

  const customer = installWorksheet.customer
  const { reference } = customer

  await window.api.openPDF(`install-${reference}`, createPDFResponse.pdf)

  ToastMessage({
    id: 'SubmitInstallWorksheet',
    title: 'Install Worksheet',
    message: 'Successfully created install worksheet',
    type: 'success'
  })
}
