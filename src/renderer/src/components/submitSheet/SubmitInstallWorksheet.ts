import { openWorksheetPDF } from '@/utility/process/pdf/openWorksheetPDF'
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
  const installWorksheet = await getInstallWorksheetAsync(
    windowTableEntryList,
    processSheetInputValue,
    file
  )

  const createPDFResponse = await uploadInstallWorksheet(installWorksheet, file)
  if (createPDFResponse.status === 'failure') {
    throw new Error(createPDFResponse.error.message)
  }

  await window.api.openPDF('test', createPDFResponse.pdf)

  //   ToastMessage({
  //     id: 'SubmitProcessWorksheet',
  //     title: 'Process Worksheet',
  //     message: 'Successfully submitted worksheet',
  //     type: 'success'
  //   })
}
