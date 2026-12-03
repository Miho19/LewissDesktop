import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '../tableEntry/TableEntry.types'
import { Cost, Extra } from './Cost.types'
import { Customer } from './Customer.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'

export type Worksheet = {
  blindType: Blind
  customer: Customer
  worksheetCost: Cost
  windowTableEntryList: WindowTableEntry[]
  factoryInstructions: string
  installInstructions: string
}

export type GetWorksheetExtraCostFn = (
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processInputSheetValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) => Promise<Extra[]>

export type InstallWorksheet = {
  blindType: Blind
  customer: Customer
  tableEntryList: Omit<TableEntry, 'price'>[]
  installInstructions: string
}
