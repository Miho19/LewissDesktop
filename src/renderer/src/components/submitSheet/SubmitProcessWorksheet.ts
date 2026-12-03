import ToastMessage from '@/components/toastMessage/ToastMessage'
import { createWorksheetPDF } from '@/utility/process/pdf/createWorksheetPDF'
import { openWorksheetPDF } from '@/utility/process/pdf/openWorksheetPDF'
import {
  uploadWorksheetPDFToOrder,
  uploadWorksheetPDFToPending,
  uploadWorksheetPDFToSharePoint
} from '@/utility/process/pdf/uploadWorksheetPDF'
import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost'
import { uploadWorksheet } from '@/utility/process/worksheet/uploadWorksheet'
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
  const worksheet = await getWorksheet(windowTableEntryList, processSheetInputValue, file)

  const uploadWorksheetResponse = await uploadWorksheet(worksheet, file)
  if (!uploadWorksheetResponse.ok) {
    throw new Error(uploadWorksheetResponse.error)
  }

  const createPDFResponse = await createWorksheetPDF(worksheet)
  if (createPDFResponse.status === 'failure') {
    throw new Error(createPDFResponse.error.message)
  }

  const pdfToSharePointResponse = await uploadWorksheetPDFToSharePoint(worksheet, createPDFResponse)
  if (!pdfToSharePointResponse.ok) {
    throw new Error(pdfToSharePointResponse.error)
  }

  const writeToOrderResponse = await uploadWorksheetPDFToOrder(worksheet, createPDFResponse)
  if (!writeToOrderResponse.ok) {
    throw new Error(writeToOrderResponse.error)
  }

  const writeToPendingResponse = await uploadWorksheetPDFToPending(worksheet, createPDFResponse)
  if (!writeToPendingResponse.ok) {
    throw new Error(writeToPendingResponse.error)
  }

  await openWorksheetPDF(worksheet, createPDFResponse)

  ToastMessage({
    id: 'SubmitProcessWorksheet',
    title: 'Process Worksheet',
    message: 'Successfully submitted worksheet',
    type: 'success'
  })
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
