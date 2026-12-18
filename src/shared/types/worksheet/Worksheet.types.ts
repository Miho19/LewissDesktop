import { Blind } from '@shared/types/blind/blind.types'
import { Cost, Extra } from './Cost.types'
import { Customer } from './Customer.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export type Worksheet = {
  blindType: Blind
  customer: Customer
  worksheetCost: Cost
  windowTableEntryList: WindowTableEntry[]
  factoryInstructions: string
  installInstructions: string
  factoryDiscount: FactoryDiscount
}

export type GetWorksheetExtraCostFn = (
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processInputSheetValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) => Promise<Extra[]>
