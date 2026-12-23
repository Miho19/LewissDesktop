import { retrievePricingScheduleAsync } from '@/utility/process/pricingSchedule/retrievePricingSchedule'
import {
  kineticsRollerIsChain,
  getKineticsRollerMotorisationCostObject
} from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import {
  getKineticsUpdatedButtingPreProcessing,
  getKineticsUpdatedIndexPreProcessing,
  kineticsDestructureControlString
} from '@/utility/process/tableEntry/shared/kinetics'
import { Blind } from '@shared/types/blind/blind.types'
import {
  isKineticsRollerPricingSchedule,
  KineticsRollerPricingSchedule
} from '@shared/types/pricing/kineticsRoller.types'

import { isKineticsRollerTableEntry } from '@shared/types/tableEntry/kineticsRoller.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function preProcessKineticsRoller(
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
  if (!isKineticsRollerPricingSchedule(pricingSchedule))
    throw new Error('incorrect pricing schedule')

  return windowTableEntry.map((wt) => {
    const tableEntry = wt.tableEntry
    if (!isKineticsRollerTableEntry(tableEntry)) throw new Error(`Incorrect table entry type`)

    const updatedControlString = adjustControlString(tableEntry.control, pricingSchedule)
    tableEntry.control = updatedControlString

    return wt
  })
}

function adjustControlString(control: string, pricingSchedule: KineticsRollerPricingSchedule) {
  if (kineticsRollerIsChain(control)) {
    control = control.replaceAll('/', '-')

    if (!control.endsWith('mm')) return `${control}mm`
    return control
  }

  const controlObject = kineticsDestructureControlString(control)

  const motorCostObject = getKineticsRollerMotorisationCostObject(control, pricingSchedule)

  return `${controlObject.type} -\n(${motorCostObject.id})`
}
