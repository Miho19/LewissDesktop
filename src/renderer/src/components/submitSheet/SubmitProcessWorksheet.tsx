import { createWorksheetPDF } from '@/utility/process/pdf/createWorksheetPDF'
import { openWorksheetPDF } from '@/utility/process/pdf/openWorksheetPDF'
import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost'
import { ProcessFile } from '@shared/types/process/Process.types'
import {
  isProcessSheetInputValueKinetics,
  ProcessSheetInputValue
} from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Customer } from '@shared/types/worksheet/Customer.types'
import { Worksheet } from '@shared/types/worksheet/Worksheet.types'

export async function SubmitProcessWorksheet(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  throw new Error('test')
  const worksheet = await getWorksheet(windowTableEntryList, processSheetInputValue, file)

  const pdfResponse = await createWorksheetPDF(worksheet)
  await openWorksheetPDF(worksheet, pdfResponse)

  // showToast('PDF created', 'success')
}

function adjustReference(reference: string) {
  return `${reference.slice(0, 5)}-${reference.slice(5)}`
}

async function getWorksheet(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const blindType = windowTableEntryList[0].blindType

  const worksheetCost = await getWorksheetCostAsync(
    blindType,
    windowTableEntryList,
    processSheetInputValue,
    file
  )

  if (!isProcessSheetInputValueKinetics(processSheetInputValue))
    throw new Error('Incorrect process input value format')

  const { customerName, reference, salesConsultant, factoryInstructions, installInstructions } =
    processSheetInputValue

  const customer: Customer = {
    customerName,
    reference: adjustReference(reference),
    salesConsultant
  }

  const worksheet: Worksheet = {
    blindType,
    customer,
    worksheetCost,
    windowTableEntryList: windowTableEntryList,
    factoryInstructions,
    installInstructions
  }

  return worksheet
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
