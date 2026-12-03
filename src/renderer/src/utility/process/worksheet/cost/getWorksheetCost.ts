import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { GetWorksheetExtraCostFn } from '@shared/types/worksheet/Worksheet.types'
import { Cost, Extra } from '@shared/types/worksheet/Cost.types'
import { getKineticsExtraListAsync } from '@/utility/process/worksheet/cost/kinetics/getKineticsExtraList'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'

export async function getWorksheetCostAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processSheetInputValue: ProcessSheetInputValue,
  file: ProjectFile | ProcessFile
) {
  const blindTotal = getTableEntryCost(windowTableEntryList)
  if (typeof blindTotal === 'undefined') return undefined // fine

  const getWorksheetExtraCostFn = blindTypeMappedToGetWorksheetExtraCostFn[blindType]
  if (typeof getWorksheetExtraCostFn === 'undefined')
    throw new Error(`${blindType} does not have a get worksheet extra cost function`)

  const extraCostList = await getWorksheetExtraCostFn(
    blindType,
    windowTableEntryList,
    processSheetInputValue,
    file
  )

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
  'Kinetics 10mm Cellular Blind': getKineticsExtraListAsync,
  'Kinetics 20mm Cellular Blind': getKineticsExtraListAsync,
  'Kinetics Blockout Roller Blind': getKineticsExtraListAsync,
  'Kinetics Light Filtering Roller Blind': getKineticsExtraListAsync,
  'Kinetics Sunscreen Roller Blind': getKineticsExtraListAsync,
  'Kinetics Mikronwood 50mm Venetian': getKineticsExtraListAsync
}

function getTableEntryCost(windowTableEntryList: WindowTableEntry[]) {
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

function getGST(blindTotal: number, extraList: Extra[], GST: number = 0.15) {
  const extraSum = sumExtraList(extraList)
  return (blindTotal + extraSum) * GST
}

function sumExtraList(extraList: Extra[]) {
  return extraList.reduce((acc, curr) => curr.cost * curr.quantity + acc, 0)
}
