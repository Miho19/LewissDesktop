import { Blind } from '@shared/types/blind/blind.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { Cover, ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile, WindowMeasurement } from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'

export type WindowTableEntry = {
  blindType: Blind
  tableEntry: TableEntry
  roomId: string
  windowId: string
}

export type PreProcessFn = (
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[]
) => Promise<WindowTableEntry[]>

export type UpdateWindowTablePriceFn = (
  windowTableEntry: WindowTableEntry,
  file: ProjectFile | ProcessFile
) => Promise<WindowTableEntry>

export type WindowTableMeta = {
  updateData: (rowIndex: number, columnId: string, value: unknown) => void
}

export type UpdateWindowTableEntryFn = (
  prevData: WindowTableEntry,
  columnId: string,
  value: unknown
) => WindowTableEntry

export type CreateWindowTableEntryListFn = (
  blindType: Blind,
  index: number,
  roomName: string,
  spec: Spec,
  cover: Cover,
  window: WindowMeasurement,
  roomId: string,
  windowId: string,
  file: ProcessFile
) => Promise<WindowTableEntry[]>

export type GetWindowTableEntryListNetPriceFn = (
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) => Promise<WindowTableEntry[]>
