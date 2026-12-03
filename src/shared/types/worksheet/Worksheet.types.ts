import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '../tableEntry/TableEntry.types'
import { Cost, Extra } from './Cost.types'
import { Customer } from './Customer.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export type Worksheet = {
  blindType: Blind
  customer: Customer
  worksheetCost: Cost
  windowTableEntryList: WindowTableEntry[]
  instructions: string
}

export type GetWorksheetExtraCostFn = (
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  file: ProjectFile
) => Promise<Extra[] | undefined>

export type InstallWorksheet = {
  blindType: Blind
  customer: Customer
  tableEntryList: Omit<TableEntry, 'price'>[]
  installInstructions: string
}
