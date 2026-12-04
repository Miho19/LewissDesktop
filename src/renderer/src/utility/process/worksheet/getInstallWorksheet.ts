import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getInstallWorksheetAsync(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {}

// const blindType = windowTableEntryList[0].blindType

//   const worksheetCost = await getWorksheetCostAsync(
//     blindType,
//     windowTableEntryList,
//     processSheetInputValue,
//     file
//   )

//   const {
//     customerName,
//     customerNumber,
//     invoiceNumber,
//     salesConsultant,
//     factoryInstructions,
//     installInstructions
//   } = processSheetInputValue

//   const customer: Customer = {
//     customerName,
//     reference: getReference(customerNumber, invoiceNumber),
//     salesConsultant
//   }

//   const worksheet: Worksheet = {
//     blindType,
//     customer,
//     worksheetCost,
//     windowTableEntryList: windowTableEntryList,
//     factoryInstructions,
//     installInstructions
//   }

//   return worksheet
