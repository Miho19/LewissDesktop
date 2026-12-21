import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { Extra } from '@shared/types/worksheet/Cost.types'
import { Customer, CustomerPersonalInformation } from '@shared/types/worksheet/Customer.types'

export type InstallCustomer = Customer &
  CustomerPersonalInformation & { salesConsultantPhoneNumber: string }

export type InstallWindowTableEntry = {
  blindType: Blind
  roomId: string
  windowId: string
  tableEntry: Omit<TableEntry, 'price' | 'net price'>
}

export type InstallWorksheet = {
  blindType: Blind
  customer: InstallCustomer
  windowTableEntryList: InstallWindowTableEntry[]
  installInstructions: string
  extraList: Extra[]
}
