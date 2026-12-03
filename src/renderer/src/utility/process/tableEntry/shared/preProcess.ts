import { preProcessKineticsCellular } from '@/utility/process/tableEntry/kineticsCellular/preProcessKineticsCellular'
import { preProcessKineticsRoller } from '@/utility/process/tableEntry/kineticsRoller'
import { Blind } from '@shared/types/blind/blind.types'
import { ProcessSheetSubmit } from '@shared/types/process/SubmitSheet.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { WindowTableEntry, PreProcessFn } from '@shared/types/WindowTableEntry.types'

function noPreProcess(
  _blindType: Blind,
  windowTableEntry: WindowTableEntry[],
  _submitType: ProcessSheetSubmit
) {
  return [...windowTableEntry]
}

function omitPriceFromWindowTableEntryList(windowTableEntry: WindowTableEntry[]) {
  return windowTableEntry.map((w) => {
    const { blindType, tableEntry } = w
    const { price: _price, ...prop } = tableEntry

    return { blindType: blindType, tableEntry: { ...prop } }
  })
}

const preProcessFunctionMap: Record<Blind, PreProcessFn> = {
  'Kinetics 10mm Cellular Blind': preProcessKineticsCellular,
  'Kinetics 20mm Cellular Blind': preProcessKineticsCellular,

  'Kinetics Sunscreen Roller Blind': preProcessKineticsRoller,
  'Kinetics Blockout Roller Blind': preProcessKineticsRoller,
  'Kinetics Light Filtering Roller Blind': preProcessKineticsRoller,

  'Kinetics Mikronwood 50mm Venetian': noPreProcess,

  "Lewis's 25mm Aluminium Venetian": noPreProcess,
  "Lewis's 50mm Aluminium Venetian": noPreProcess,
  "Lewis's 50mm Fauxwood Venetian": noPreProcess,
  "Lewis's 63mm Fauxwood Venetian": noPreProcess,
  "Lewis's 50mm Phoenixwood Venetian": noPreProcess,
  "Lewis's 63mm Phoenixwood Venetian": noPreProcess,

  'Santa Fe Woodlore Shutter': noPreProcess,
  'Santa Fe Woodlore Plus Shutter': noPreProcess,
  'Santa Fe Waterproof Woodlore Plus Shutter': noPreProcess,
  'Santa Fe Normandy Shutter': noPreProcess,

  'Roman Blind': noPreProcess,
  'Separate Lining': noPreProcess,
  'Unlined Curtain': noPreProcess,
  'Lined Curtain': noPreProcess,
  'Sheer Curtain': noPreProcess,
  'Interlined Curtain': noPreProcess
}

export function preProcessAsync(
  windowTableEntryList: WindowTableEntry[],
  submitType: ProcessSheetSubmit
): TableEntry[] | Omit<TableEntry, 'price'>[] {
  const blindType = windowTableEntryList[0].blindType
  const preProcessFunction = preProcessFunctionMap[blindType]
  if (typeof preProcessFunction === 'undefined')
    throw new Error(`${blindType} does not have a pre process function`)

  const updatedList = preProcessFunction(
    blindType,
    structuredClone(windowTableEntryList),
    submitType
  )

  if (submitType === 'process') return updatedList.map((w) => w.tableEntry)

  return omitPriceFromWindowTableEntryList(updatedList).map((w) => w.tableEntry)
}
