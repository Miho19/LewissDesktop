import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { GetWorksheetExtraCostFn } from '@shared/types/worksheet/Worksheet.types'
import { Cost, Extra } from '@shared/types/worksheet/Cost.types'
import { getKineticsExtraListAsync } from '@/utility/process/worksheet/cost/kinetics/getKineticsExtraList'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { getSantaFeShutterExtraListAsync } from '@/utility/process/worksheet/cost/santaFe/getSantaFeShutterExtraList'
import { getLewissAluminiumExtraListAsync } from '@/utility/process/worksheet/cost/venetian/getLewissAluminiumExtraList'
import { getLewissFauxwoodExtraListAsync } from '@/utility/process/worksheet/cost/venetian/getLewissFauxwoodExtraList'
import { getLewissPhoenixwoodExtraListAsync } from '@/utility/process/worksheet/cost/venetian/getLewissPhoenixwoodExtraList'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { getWindowTableEntryNetPrice } from '@/utility/process/windowTableEntry/getWindowTableEntryNetPrice'

export async function getWorksheetCostAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  factoryDiscount: FactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  const entryListUpdated = await getWindowTableEntryNetPrice(
    windowTableEntryList,
    factoryDiscount,
    file
  )

  const getWorksheetExtraCostFn = getWorksheetExtraCostFunctionMap[blindType]
  if (typeof getWorksheetExtraCostFn === 'undefined')
    throw new Error(`${blindType} does not have a get worksheet extra cost function`)

  const extraCostList = await getWorksheetExtraCostFn(
    blindType,
    entryListUpdated,
    processSheetInputValue,
    file
  )

  const gross = getCost(windowTableEntryList, extraCostList, 'gross')
  const net = getCost(entryListUpdated, extraCostList, 'net')

  const worksheetCost: Cost = {
    extra: extraCostList,

    grossBlindTotal: gross.blindTotal,
    grossGst: gross.gst,
    grossTotal: gross.total,

    netBlindTotal: net.blindTotal,
    netGst: net.gst,
    netTotal: net.total
  }

  return worksheetCost
}

function getCost(
  windowTableEntryList: WindowTableEntry[],
  extraCostList: Extra[],
  type: 'gross' | 'net'
): { type: 'gross' | 'net'; blindTotal: number; gst: number; total: number } {
  if (typeof type !== 'string') throw new Error(`type:${type} is invalid`)

  const priceFieldName = type === 'gross' ? 'price' : 'net price'

  const blindTotal = getTableEntryCost(windowTableEntryList, priceFieldName)
  const extraSum = sumExtraList(extraCostList)
  const gst = getGST(blindTotal, extraSum)
  const total = blindTotal + extraSum + gst

  return {
    type,
    blindTotal,
    gst,
    total
  }
}

export const getWorksheetExtraCostFunctionMap: Record<Blind, GetWorksheetExtraCostFn> = {
  'Kinetics 10mm Cellular Blind': getKineticsExtraListAsync,
  'Kinetics 20mm Cellular Blind': getKineticsExtraListAsync,
  'Kinetics Blockout Roller Blind': getKineticsExtraListAsync,
  'Kinetics Light Filtering Roller Blind': getKineticsExtraListAsync,
  'Kinetics Sunscreen Roller Blind': getKineticsExtraListAsync,
  'Kinetics Mikronwood 50mm Venetian': getKineticsExtraListAsync,

  'Roman Blind': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  'Separate Lining': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  'Unlined Curtain': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  'Lined Curtain': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  'Sheer Curtain': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  'Interlined Curtain': function (
    _blindType: Blind,
    _windowTableEntryList: WindowTableEntry[],
    _processInputSheetValue: ProcessSheetInputValue,
    _file: ProjectFile | ProcessFile
  ): Promise<Extra[]> {
    throw new Error('Function not implemented.')
  },
  "Lewis's 25mm Aluminium Venetian": getLewissAluminiumExtraListAsync,
  "Lewis's 50mm Aluminium Venetian": getLewissAluminiumExtraListAsync,

  "Lewis's 50mm Fauxwood Venetian": getLewissFauxwoodExtraListAsync,
  "Lewis's 63mm Fauxwood Venetian": getLewissFauxwoodExtraListAsync,

  "Lewis's 50mm Phoenixwood Venetian": getLewissPhoenixwoodExtraListAsync,
  "Lewis's 63mm Phoenixwood Venetian": getLewissPhoenixwoodExtraListAsync,

  'Santa Fe Woodlore Shutter': getSantaFeShutterExtraListAsync,
  'Santa Fe Woodlore Plus Shutter': getSantaFeShutterExtraListAsync,
  'Santa Fe Waterproof Woodlore Plus Shutter': getSantaFeShutterExtraListAsync,
  'Santa Fe Normandy Shutter': getSantaFeShutterExtraListAsync
}

function getTableEntryCost(
  windowTableEntryList: WindowTableEntry[],
  priceFieldName: 'price' | 'net price'
) {
  if (!(priceFieldName in windowTableEntryList[0].tableEntry)) {
    throw new Error(`Window Table Entry is missing ${priceFieldName} field`)
  }

  const blindTotal = windowTableEntryList.reduce(
    (acc, curr) => acc + parseFloat(curr.tableEntry[priceFieldName]),
    0
  )
  return blindTotal
}

function getGST(blindTotal: number, extraListSum: number, GST: number = 0.15) {
  return (blindTotal + extraListSum) * GST
}

function sumExtraList(extraList: Extra[]) {
  return extraList.reduce((acc, curr) => curr.cost * curr.quantity + acc, 0)
}
