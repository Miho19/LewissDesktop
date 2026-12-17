import { getKineticsCellularWindowTableEntryNetPrice } from '@/utility/process/windowTableEntry/kineticsCellular'
import { getKineticsMikronwoodWindowTableEntryNetPrice } from '@/utility/process/windowTableEntry/kineticsMikronwood'
import { getKineticsRollerWindowTableEntryNetPrice } from '@/utility/process/windowTableEntry/kineticsRoller'
import { Blind } from '@shared/types/blind/blind.types'
import { FactoryDiscount } from '@shared/types/process/factoryDiscount.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import {
  GetWindowTableEntryListNetPriceFn,
  WindowTableEntry
} from '@shared/types/WindowTableEntry.types'

export async function getWindowTableEntryNetPrice(
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  if (factoryDiscount === 'none') {
    return windowTableEntryList.map((w) => {
      return { ...w, tableEntry: { ...w.tableEntry, 'net price': '0.00' } }
    })
  }

  const blindType = windowTableEntryList[0].blindType

  const netPriceFunction = functionMap[blindType]
  if (typeof netPriceFunction === 'undefined')
    throw new Error(`${blindType} does not have a netPrice function`)

  const result = await netPriceFunction(windowTableEntryList, factoryDiscount, file)
  return result
}

const functionMap: Record<Blind, GetWindowTableEntryListNetPriceFn> = {
  'Kinetics 10mm Cellular Blind': getKineticsCellularWindowTableEntryNetPrice,
  'Kinetics 20mm Cellular Blind': getKineticsCellularWindowTableEntryNetPrice,
  'Kinetics Sunscreen Roller Blind': getKineticsRollerWindowTableEntryNetPrice,
  'Kinetics Blockout Roller Blind': getKineticsRollerWindowTableEntryNetPrice,
  'Kinetics Light Filtering Roller Blind': getKineticsRollerWindowTableEntryNetPrice,
  "Lewis's 25mm Aluminium Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Aluminium Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Fauxwood Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Fauxwood Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Phoenixwood Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Phoenixwood Venetian": function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Mikronwood 50mm Venetian': getKineticsMikronwoodWindowTableEntryNetPrice,
  'Santa Fe Woodlore Shutter': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Plus Shutter': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Waterproof Woodlore Plus Shutter': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Normandy Shutter': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Roman Blind': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    _windowTableEntryList: WindowTableEntry[],
    _factoryDiscount: FactoryDiscount,
    _file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  }
}
