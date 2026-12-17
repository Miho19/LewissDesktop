import ToastMessage from '@/components/toastMessage/ToastMessage'
import { createWorksheetPDF } from '@/utility/process/pdf/createWorksheetPDF'
import { openWorksheetPDF } from '@/utility/process/pdf/openWorksheetPDF'
import {
  uploadWorksheetPDFToOrder,
  uploadWorksheetPDFToPending,
  uploadWorksheetPDFToSharePoint
} from '@/utility/process/pdf/uploadWorksheetPDF'
import { getWorksheetAsync } from '@/utility/process/worksheet/getWorksheet'
import { uploadWorksheet } from '@/utility/process/worksheet/uploadWorksheet'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function SubmitProcessWorksheetAsync(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const worksheet = await getWorksheetAsync(
    windowTableEntryList,
    processSheetInputValue,
    factoryDiscount,
    file
  )

  const createPDFResponse = await createWorksheetPDF(worksheet)
  if (createPDFResponse.status === 'failure') {
    throw new Error(createPDFResponse.error.message)
  }

  // const uploadWorksheetResponse = await uploadWorksheet(worksheet, file)
  // if (!uploadWorksheetResponse.ok) {
  //   throw new Error(uploadWorksheetResponse.error)
  // }

  // const pdfToSharePointResponse = await uploadWorksheetPDFToSharePoint(worksheet, createPDFResponse)
  // if (!pdfToSharePointResponse.ok) {
  //   throw new Error(pdfToSharePointResponse.error)
  // }

  // const writeToOrderResponse = await uploadWorksheetPDFToOrder(worksheet, createPDFResponse)
  // if (!writeToOrderResponse.ok) {
  //   throw new Error(writeToOrderResponse.error)
  // }

  // const writeToPendingResponse = await uploadWorksheetPDFToPending(worksheet, createPDFResponse)
  // if (!writeToPendingResponse.ok) {
  //   throw new Error(writeToPendingResponse.error)
  // }

  await openWorksheetPDF(worksheet, createPDFResponse)

  ToastMessage({
    id: 'SubmitProcessWorksheet',
    title: 'Process Worksheet',
    message: 'Successfully submitted worksheet',
    type: 'success'
  })
}
