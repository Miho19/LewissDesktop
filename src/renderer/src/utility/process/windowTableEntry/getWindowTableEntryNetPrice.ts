import { Blind } from '@shared/types/blind/blind.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import {
  GetWindowTableEntryListNetPriceFn,
  WindowTableEntry
} from '@shared/types/WindowTableEntry.types'

// against better judgement, keep the same object reference and just add to the netPrice oppose to returning a new object
// will change this later

export async function getWindowTableEntryNetPrice(
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: ProcessSheetFactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const blindType = windowTableEntryList[0].blindType

  const netPriceFunction = functionMap[blindType]
  if (typeof netPriceFunction === 'undefined')
    throw new Error(`${blindType} does not have a netPrice function`)

  const result = await netPriceFunction(windowTableEntryList, factoryDiscount, file)
  return result
}

const functionMap: Record<Blind, GetWindowTableEntryListNetPriceFn> = {
  'Kinetics 10mm Cellular Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics 20mm Cellular Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Sunscreen Roller Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Blockout Roller Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Light Filtering Roller Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 25mm Aluminium Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Aluminium Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Fauxwood Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Fauxwood Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 50mm Phoenixwood Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 63mm Phoenixwood Venetian": function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Kinetics Mikronwood 50mm Venetian': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Shutter': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Woodlore Plus Shutter': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Waterproof Woodlore Plus Shutter': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Santa Fe Normandy Shutter': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Roman Blind': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    windowTableEntryList: WindowTableEntry[],
    factoryDiscount: ProcessSheetFactoryDiscount,
    file: ProjectFile | ProcessFile
  ): Promise<WindowTableEntry[]> {
    throw new Error('Function not implemented.')
  }
}
