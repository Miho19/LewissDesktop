import { retrievePricingScheduleAsync } from '@/utility/process/pricingSchedule/retrievePricingSchedule'
import {
  getKineticsRollerMotorisationCostObject,
  kineticsRollerDestructureControlString,
  kineticsRollerIsChain
} from '@/utility/process/tableEntry/kineticsRoller'
import {
  getKineticsUpdatedButtingPreProcessing,
  getKineticsUpdatedIndexPreProcessing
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

// remove colour and length from motor option
function adjustControlString(control: string, pricingSchedule: KineticsRollerPricingSchedule) {
  if (kineticsRollerIsChain(control)) {
    control = control.replaceAll('/', '-')

    if (!control.endsWith('mm')) return `${control}mm`
    return control
  }

  const controlObject = kineticsRollerDestructureControlString(control)
  if (typeof controlObject === 'undefined') return control

  const motorCostObject = getKineticsRollerMotorisationCostObject(control, pricingSchedule)
  if (typeof motorCostObject === 'undefined')
    throw new Error(`control: ${control} was not found in Kinetics Roller Pricing Schedule`)

  return `${controlObject.type} - (${motorCostObject.id})`
}
