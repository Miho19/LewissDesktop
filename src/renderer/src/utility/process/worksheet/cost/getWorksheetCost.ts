import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { GetWorksheetExtraCostFn } from '@shared/types/worksheet/Worksheet.types'
import { getKineticsCellularWorksheetExtraCostAsync } from '@renderer/utility/process/worksheet/cost/kinetics/getKineticsCellularWorksheetExtraCost'
import { getKineticsRollerWorksheetExtraCostAsync } from '@renderer/utility/process/worksheet/cost/kinetics/getKineticsRollerWorksheetExtraCost'
import { Cost, Extra } from '@shared/types/worksheet/Cost.types'
import { getKineticsMikronwoodWorksheetExtraCostAsync } from '@/utility/process/worksheet/cost/kinetics/getKineticsMikronwoodWorksheetExtraCost'
import { kineticsGetExtraListAsync } from '@/utility/process/worksheet/cost/kinetics/shared'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { ProcessFile } from '@shared/types/process/Process.types'

export async function getWorksheetCostAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  file: ProjectFile | ProcessFile
) {
  const blindTotal = getTableEntryCost(windowTableEntryList)
  if (typeof blindTotal === 'undefined') return undefined // fine

  const getWorksheetExtraCostFn = blindTypeMappedToGetWorksheetExtraCostFn[blindType]
  if (typeof getWorksheetExtraCostFn === 'undefined')
    throw new Error(`${blindType} does not have a get worksheet extra cost function`)

  const extraCostList = await getWorksheetExtraCostFn(blindType, windowTableEntryList, file) // need to respect the input values

  // kineticsGetExtraListAsync use this

  if (typeof extraCostList === 'undefined')
    throw new Error('Unable to generate worksheet extra cost')

  const gst = getGST(blindTotal, extraCostList)

  const total = blindTotal + sumExtraList(extraCostList) + gst

  const worksheetCost: Cost = {
    blindTotal,
    gst,
    total,
    extra: extraCostList
  }

  return worksheetCost
}

const blindTypeMappedToGetWorksheetExtraCostFn: Record<Blind, GetWorksheetExtraCostFn> = {
  'Kinetics 10mm Cellular Blind': getKineticsCellularWorksheetExtraCostAsync,
  'Kinetics 20mm Cellular Blind': getKineticsCellularWorksheetExtraCostAsync,
  'Kinetics Blockout Roller Blind': getKineticsRollerWorksheetExtraCostAsync,
  'Kinetics Light Filtering Roller Blind': getKineticsRollerWorksheetExtraCostAsync,
  'Kinetics Sunscreen Roller Blind': getKineticsRollerWorksheetExtraCostAsync,
  'Kinetics Mikronwood 50mm Venetian': getKineticsMikronwoodWorksheetExtraCostAsync
}

export function getTableEntryCost(windowTableEntryList: WindowTableEntry[]) {
  try {
    const blindTotal = windowTableEntryList.reduce(
      (acc, curr) => acc + parseFloat(curr.tableEntry.price),
      0
    )
    return blindTotal
  } catch (error) {
    return undefined
  }
}

export function getGST(blindTotal: number, extraList: Extra[], GST: number = 0.15) {
  const extraSum = sumExtraList(extraList)
  return (blindTotal + extraSum) * GST
}

export function sumExtraList(extraList: Extra[]) {
  return extraList.reduce((acc, curr) => curr.cost * curr.quantity + acc, 0)
}

export async function kineticsGetWorksheetCostAsync(
  tableEntryList: TableEntry[],
  remote: number,
  charger: number,
  smartHub: number
) {
  const blindTotal = getTableEntryCost(tableEntryList)
  if (typeof blindTotal === 'undefined') return undefined

  const extraCostList = await kineticsGetExtraListAsync(remote, charger, smartHub)
  if (typeof extraCostList === 'undefined') return undefined

  const gst = getGST(blindTotal, extraCostList)

  const total = blindTotal + sumExtraList(extraCostList) + gst

  const worksheetCost: Cost = {
    blindTotal,
    gst,
    total,
    extra: extraCostList
  }

  return worksheetCost
}
