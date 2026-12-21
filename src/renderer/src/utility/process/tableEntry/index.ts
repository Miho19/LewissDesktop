import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { CreateTableEntryFn, TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { WindowDisplay } from '@shared/types/WindowDisplay.types'
import { getRoom } from '../windowDisplay/getRoom'
import { getWindow } from '../windowDisplay/getWindow'
import { getKineticsCellularTableEntryAsync } from './kineticsCellular/getKineticsCellularTableEntry'
import { getKineticsRollerTableEntryAsync } from '@renderer/utility/process/tableEntry/kineticsRoller'
import { getSantaFeShutterTableEntryAsync } from '@renderer/utility/process/tableEntry/santaFeShutter'
import { getKineticsMikronwoodTableEntryAsync } from '@/utility/process/tableEntry/kineticsMikronwood'
import { getLewissAluminiumTableEntryAsync } from '@/utility/process/tableEntry/lewissAluminium'
import { getLewisPhoenixwoodTableEntryAsync } from '@/utility/process/tableEntry/lewissPhoenixwood'
import { getLewissFauxwoodTableEntryAsync } from '@/utility/process/tableEntry/lewissFauxwood'
import { getRomanTableEntryAsync } from '@/utility/process/tableEntry/roman'
import { getCurtainTableEntryAsync } from '@/utility/process/tableEntry/curtain'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export const WHOLESALE_RATE_MAIN = 1.0 - 0.57
export const WHOLESALE_RATE_MOTOR = 1.0 - 0.5
export const FREE_MOTORISATION_NET_PRICE = 35

export async function getTableEntryListAsync(
  blindType: Blind,
  windowDisplayList: WindowDisplay[],
  file: ProjectFile,
  cb?: (blindType: Blind, tableEntry: TableEntry, roomId: string, windowId: string) => void
) {
  const createFn = getTableEntryFunctionMap[blindType]
  if (typeof createFn === 'undefined') {
    console.log(getTableEntryFunctionMap)
    throw new Error('Blind type does not have table entry creation function')
  }

  const entries: TableEntry[] = []

  for (const windowDisplay of windowDisplayList) {
    const { roomId, windowId } = windowDisplay

    const room = getRoom(roomId, file)
    if (typeof room === 'undefined')
      throw new Error('Window Display room Id did not return a valid room')
    const windowMeasurement = getWindow(windowId, file)
    if (typeof windowMeasurement === 'undefined')
      throw new Error('Window Display window Id did not return a valid window measurement')

    const index = getCurrentTableEntryIndex(entries)

    const result = await createFn(
      blindType,
      index,
      windowDisplay,
      room,
      windowMeasurement,
      entries,
      file
    )

    for (const newEntry of result) {
      if (typeof newEntry === 'undefined') continue
      entries.push(newEntry)
      cb?.(blindType, newEntry, roomId, windowId)
    }
  }

  return entries
}

function getCurrentTableEntryIndex(tableEntryList: TableEntry[]) {
  const currentMax = tableEntryList.reduce((max, curr) => (curr.index > max ? curr.index : max), -1)
  if (currentMax <= 0) return 1
  return currentMax + 1
}

const getTableEntryFunctionMap: Readonly<Record<Blind, CreateTableEntryFn>> = Object.freeze({
  'Kinetics Blockout Roller Blind': getKineticsRollerTableEntryAsync,
  'Kinetics Light Filtering Roller Blind': getKineticsRollerTableEntryAsync,
  'Kinetics Sunscreen Roller Blind': getKineticsRollerTableEntryAsync,
  'Kinetics 10mm Cellular Blind': getKineticsCellularTableEntryAsync,
  'Kinetics 20mm Cellular Blind': getKineticsCellularTableEntryAsync,

  'Kinetics Mikronwood 50mm Venetian': getKineticsMikronwoodTableEntryAsync,
  'Santa Fe Normandy Shutter': getSantaFeShutterTableEntryAsync,
  'Santa Fe Waterproof Woodlore Plus Shutter': getSantaFeShutterTableEntryAsync,
  'Santa Fe Woodlore Plus Shutter': getSantaFeShutterTableEntryAsync,
  'Santa Fe Woodlore Shutter': getSantaFeShutterTableEntryAsync,
  "Lewis's 25mm Aluminium Venetian": getLewissAluminiumTableEntryAsync,
  "Lewis's 50mm Aluminium Venetian": getLewissAluminiumTableEntryAsync,
  "Lewis's 50mm Fauxwood Venetian": getLewissFauxwoodTableEntryAsync,
  "Lewis's 63mm Fauxwood Venetian": getLewissFauxwoodTableEntryAsync,
  "Lewis's 50mm Phoenixwood Venetian": getLewisPhoenixwoodTableEntryAsync,
  "Lewis's 63mm Phoenixwood Venetian": getLewisPhoenixwoodTableEntryAsync,
  'Roman Blind': getRomanTableEntryAsync,
  'Separate Lining': getCurtainTableEntryAsync,
  'Unlined Curtain': getCurtainTableEntryAsync,
  'Lined Curtain': getCurtainTableEntryAsync,
  'Sheer Curtain': getCurtainTableEntryAsync,
  'Interlined Curtain': getCurtainTableEntryAsync
})

export function getFactoryDiscountPercentage(factoryDiscount: FactoryDiscount) {
  switch (factoryDiscount) {
    case 'none':
      return 1
    case 'free motorisation':
      return 1
    case '20%':
      return 1.0 - 0.15
    default:
      throw new Error(`discount: ${factoryDiscount} is not specified`)
  }
}
