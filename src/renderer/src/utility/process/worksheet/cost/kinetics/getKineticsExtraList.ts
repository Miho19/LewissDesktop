import { isKineticsAccessorySchedule } from '@shared/types/pricing/kineticsAccessories.types'
import { Extra } from '@shared/types/worksheet/Cost.types'
import { retrieveAccessorySchedule } from '@renderer/utility/process/pricingSchedule/retrievePricingSchedule'
import { WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { Blind } from '@shared/types/blind/blind.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import {
  isProcessSheetInputValueKinetics,
  ProcessSheetInputValue
} from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { isKineticsTableEntryList } from '@shared/types/tableEntry/kinetics'

// as per email, extras are not effected by factory discounts
export async function getKineticsExtraListAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  processInputSheetValue: ProcessSheetInputValue,
  _file: ProjectFile | ProcessFile
) {
  const tableEntryList = windowTableEntryList.map((t) => t.tableEntry)

  if (!isKineticsTableEntryList(tableEntryList))
    throw new Error('Must be Kinetics table entry list')

  const accessorySchedule = await retrieveAccessorySchedule(blindType)
  if (typeof accessorySchedule === 'undefined')
    throw new Error('unable to retrieve Kinetics accessory schedule')
  if (!isKineticsAccessorySchedule(accessorySchedule))
    throw new Error('Kinetics accessory schedule format is invalid')

  if (!isProcessSheetInputValueKinetics(processInputSheetValue))
    throw new Error('Input sheet values are not Kinetics')

  const { remote, charger, smartHub } = processInputSheetValue

  const output: Extra[] = []

  const remoteCostObject = accessorySchedule.motorisation.find(
    (m) => m.name.localeCompare('remote', undefined, { sensitivity: 'base' }) === 0
  )
  if (typeof remoteCostObject === 'undefined')
    throw new Error('Kinetics accessory schedule missing remote cost')

  const remoteCost = remoteCostObject.cost * WHOLESALE_RATE_MOTOR

  const remoteExtra: Extra = {
    name: '15 Channel Remote',
    quantity: remote,
    cost: remoteCost
  }

  output.push(remoteExtra)

  const chargerCostObject = accessorySchedule.motorisation.find((m) => m.name === 'usbCharger')
  if (typeof chargerCostObject === 'undefined')
    throw new Error('Kinetics accessory schedule missing charger cost')

  const chargerCost = chargerCostObject.cost * WHOLESALE_RATE_MOTOR

  const chargerExtra: Extra = {
    name: 'USB Charger Cable',
    quantity: charger,
    cost: chargerCost
  }

  output.push(chargerExtra)

  const smartHubObject = accessorySchedule.motorisation.find((m) => m.name === 'smartLinkHub')
  if (typeof smartHubObject === 'undefined')
    throw new Error('Kinetics accessory schedule missing smartHub cost')

  const smartLinkHubCost = smartHubObject.cost * WHOLESALE_RATE_MOTOR

  const smartHubExtra: Extra = {
    name: 'Smart Link Hub',
    quantity: smartHub,
    cost: smartLinkHubCost
  }

  output.push(smartHubExtra)

  return output
}
