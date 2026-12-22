import { retrievePricingScheduleAsync } from '@/utility/process/pricingSchedule/retrievePricingSchedule'
import {
  getKineticsCellularMotorCostObject,
  kineticsCellularIsControlCord
} from '@/utility/process/tableEntry/kineticsCellular/getKineticsCellularControlCost'
import {
  getKineticsUpdatedButtingPreProcessing,
  getKineticsUpdatedIndexPreProcessing,
  kineticsDestructureControlString
} from '@/utility/process/tableEntry/shared/kinetics'
import { Blind } from '@shared/types/blind/blind.types'
import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { isKineticsCellularTableEntry } from '@shared/types/tableEntry/kineticsCellular.types'

import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function preProcessKineticsCellular(
  blindType: Blind,
  windowTableEntry: WindowTableEntry[]
) {
  const updatedIndex = getKineticsUpdatedIndexPreProcessing(windowTableEntry)

  const updatedButting = getKineticsUpdatedButtingPreProcessing(updatedIndex)

  const updatedControl = await getUpdatedControl(blindType, updatedButting)

  return updatedControl
}

async function getUpdatedControl(blindType: Blind, windowTableEntry: WindowTableEntry[]) {
  const pricingSchedule = await retrievePricingScheduleAsync(blindType)
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('incorrect pricing schedule')

  return windowTableEntry.map((wt) => {
    const tableEntry = wt.tableEntry
    if (!isKineticsCellularTableEntry(tableEntry)) throw new Error(`Incorrect table entry type`)

    const updatedControlString = adjustControlString(tableEntry.control, pricingSchedule)
    tableEntry.control = updatedControlString

    return wt
  })
}

function adjustControlString(control: string, pricingSchedule: KineticsCellularPricingSchedule) {
  const controlObject = kineticsDestructureControlString(control)

  const { type, length } = controlObject

  if (kineticsCellularIsControlCord(control)) {
    const lengthAdjusted = !length.endsWith('mm') ? `${length}mm` : `${length}`
    return `${type} - ${lengthAdjusted}`
  }

  const motorCostObject = getKineticsCellularMotorCostObject(control, pricingSchedule)

  return `${type} -\n(${motorCostObject.id})`
}
