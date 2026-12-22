import { preProcessAsync } from '@/utility/process/tableEntry/shared/preProcess'
import { getWindowTableEntryNetPriceAsync } from '@/utility/process/windowTableEntry/getWindowTableEntryNetPrice'
import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost/getWorksheetCost'
import { getWorksheetReference } from '@/utility/process/worksheet/getInstallWorksheet'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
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

  const windowTableEntryListWithNetPrice = await getWindowTableEntryNetPriceAsync(
    windowTableEntryList,
    factoryDiscount,
    file
  )

  const worksheetCost = await getWorksheetCostAsync(
    blindType,
    windowTableEntryList,
    windowTableEntryListWithNetPrice,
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

  const preProcessedWindowTableEntryList = await preProcessAsync(windowTableEntryListWithNetPrice)

  const worksheet: Worksheet = {
    blindType,
    customer,
    worksheetCost,
    windowTableEntryList: preProcessedWindowTableEntryList,
    factoryInstructions,
    installInstructions,
    factoryDiscount
  }

  return worksheet
}
