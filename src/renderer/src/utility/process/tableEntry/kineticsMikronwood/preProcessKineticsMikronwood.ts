import {
  getKineticsUpdatedButtingPreProcessing,
  getKineticsUpdatedIndexPreProcessing
} from '@/utility/process/tableEntry/shared/kinetics'
import { Blind } from '@shared/types/blind/blind.types'

import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function preProcessKineticsMikronwood(
  _blindType: Blind,
  windowTableEntry: WindowTableEntry[]
) {
  const updatedIndex = getKineticsUpdatedIndexPreProcessing(windowTableEntry)

  const updatedButting = getKineticsUpdatedButtingPreProcessing(updatedIndex)

  //   const updatedControl = await getUpdatedControl(blindType, updatedButting)

  return updatedButting
}

// async function getUpdatedControl(blindType: Blind, windowTableEntry: WindowTableEntry[]) {
//   const pricingSchedule = await retrievePricingScheduleAsync(blindType)
//   if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
//     throw new Error('incorrect pricing schedule')

//   return windowTableEntry.map((wt) => {
//     const tableEntry = wt.tableEntry
//     if (!isKineticsMikronwoodTableEntry(tableEntry)) throw new Error(`Incorrect table entry type`)

//     const updatedControlString = adjustControlString(tableEntry.control, pricingSchedule)
//     tableEntry.control = updatedControlString

//     return wt
//   })
// }

// function adjustControlString(control: string, pricingSchedule: KineticsCellularPricingSchedule) {
//   const controlObject = kineticsDestructureControlString(control)

//   const { type, length } = controlObject

//   if (kineticsCellularIsControlCord(control)) {
//     const lengthAdjusted = !length.endsWith('mm') ? `${length}mm` : `${length}`
//     return `${type} - ${lengthAdjusted}`
//   }

//   const motorCostObject = getKineticsCellularMotorCostObject(control, pricingSchedule)

//   return `${type} -\n(${motorCostObject.id})`
// }
