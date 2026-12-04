import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'

type InstallCustomer = {}

type InstallWindowTableEntry = {
  blindType: Blind
  roomId: string
  windowId: string
  tableEntry: Omit<TableEntry, 'price'>
}

export type InstallWorksheet = {
  blindType: Blind
  customer: InstallCustomer
  windowTableEntryList: InstallWindowTableEntry[]
  installInstructions: string
}
