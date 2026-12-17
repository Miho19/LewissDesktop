import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost'
import { getWorksheetReference } from '@/utility/process/worksheet/getInstallWorksheet'
import { FactoryDiscount } from '@shared/types/process/factoryDiscount.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Customer } from '@shared/types/worksheet/Customer.types'
import { Worksheet } from '@shared/types/worksheet/Worksheet.types'

export async function getWorksheetAsync(
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const blindType = windowTableEntryList[0].blindType

  const worksheetCost = await getWorksheetCostAsync(
    blindType,
    windowTableEntryList,
    processSheetInputValue,
    factoryDiscount,
    file
  )

  const {
    customerName,
    customerNumber,
    invoiceNumber,
    salesConsultant,
    factoryInstructions,
    installInstructions
  } = processSheetInputValue

  const customer: Customer = {
    customerName,
    reference: getWorksheetReference(customerNumber, invoiceNumber),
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
