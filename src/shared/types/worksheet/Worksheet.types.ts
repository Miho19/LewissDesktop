import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '../tableEntry/TableEntry.types'
import { Cost, Extra } from './Cost.types'
import { Customer } from './Customer.types'
import { ProjectFile } from '@shared/types/Project.types'

export type Worksheet = {
  blindType: Blind
  customer: Customer
  worksheetCost: Cost
  tableEntryList: TableEntry[]
  instructions: string
}

export type GetWorksheetExtraCostFn = (
  blindType: Blind,
  tableEntryList: TableEntry[],
  file: ProjectFile
) => Promise<Extra[] | undefined>

export type InstallWorksheet = {
  blindType: Blind
  customer: Customer
  tableEntryList: Omit<TableEntry, 'price'>[]
  installInstructions: string
}
