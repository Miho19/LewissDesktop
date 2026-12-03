import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Cost } from '@shared/types/worksheet/Cost.types'

export function adjustReference(reference: string) {
  return `${reference.slice(0, 5)}-${reference.slice(5)}`
}

export async function SubmitProcessWorksheet(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const blindType = windowTableEntryList[0].blindType
  const worksheetCost = getWorksheetCostAsync(blindType, windowTableEntryList, file)

  // get worksheet cost
  // create worksheet object
}

// const uploadWorksheetResponse = await uploadWorksheet(worksheet, file)

// if (!uploadWorksheetResponse.ok) {
//   showToast(uploadWorksheetResponse.error, 'error')
//   closeSheet()
//   return
// }

// const pdfResponse = await createWorksheetPDF(worksheet)

// const pdfToSharePointResponse = await uploadWorksheetPDFToSharePoint(worksheet, pdfResponse)
// if (!pdfToSharePointResponse.ok) {
//   showToast(pdfToSharePointResponse.error, 'error')
//   closeSheet()
//   return
// }

// const writeToOrderResponse = await uploadWorksheetPDFToOrder(worksheet, pdfResponse)
// if (!writeToOrderResponse.ok) {
//   showToast(writeToOrderResponse.error, 'error')
//   closeSheet()
//   return
// }

// const writeToPendingResponse = await uploadWorksheetPDFToPending(worksheet, pdfResponse)
// if (!writeToPendingResponse.ok) {
//   showToast(writeToPendingResponse.error, 'error')
//   closeSheet()
//   return
// }

// await openWorksheetPDF(worksheet, pdfResponse)
// showToast('PDF created', 'success')

// closeSheet()
