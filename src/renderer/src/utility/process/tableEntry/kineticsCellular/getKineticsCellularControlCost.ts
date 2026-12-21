import { FREE_MOTORISATION_NET_PRICE, WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry'
import { kineticsRollerDestructureControlString } from '@/utility/process/tableEntry/kineticsRoller/getKineticsRollerControlCost'
import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'

export const KineticsCellularControlOption = ['cord', 'lithium-ion'] as const

export function getKineticsCellularControlCost(
  control: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Cellular Pricing Schedule required for control cost')

  if (!isControlValid(control)) throw new Error('Control input is invalid')
  if (isControlCord(control)) return { cost: 0, netPrice: 0 }

  if (!isControlMotorised(control)) throw new Error('Control is neither cord or motorised')

  const motorCost = getMotorCostObject(pricingSchedule).cost * WHOLESALE_RATE_MOTOR

  const netPrice = getMotorNetPrice(control, motorCost, factoryDiscount, pricingSchedule)

  return { cost: motorCost, netPrice }
}

function getMotorNetPrice(
  control: string,
  motorCost: number,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: KineticsCellularPricingSchedule
) {
  if (factoryDiscount !== 'free motorisation') return motorCost
  if (!control.toLocaleLowerCase().includes('lithium-ion'))
    throw new Error(`control: ${control} must be motorised`)

  const controlArray = pricingSchedule.control

  const biDirectionMotorCostObject = controlArray.find(
    (c) => c.name.localeCompare('bi-directional motor', undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof biDirectionMotorCostObject === 'undefined')
    throw new Error(`unable to retrieve biDirectionMotorCostObject`)

  const externalBatteryPackCostObject = controlArray.find(
    (c) => c.name.localeCompare('external battery pack', undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof externalBatteryPackCostObject === 'undefined')
    throw new Error(`unable to retrieve externalBatteryPackCostObject`)

  return FREE_MOTORISATION_NET_PRICE + externalBatteryPackCostObject.cost * WHOLESALE_RATE_MOTOR
}

function getMotorCostObject(pricingSchedule: KineticsCellularPricingSchedule) {
  const controlArray = pricingSchedule.control
  const motorCostObject = controlArray.find(
    (c) => c.name.localeCompare('lithium-ion', undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof motorCostObject === 'undefined')
    throw new Error(`unable to find lithium-ion cost object`)

  return motorCostObject
}

function isControlValid(control: string) {
  if (!control) return false
  if (control.trim().length === 0) return false
  return true
}

function isControlCord(control: string) {
  const controlAdjusted = control.trim().toLowerCase()
  return controlAdjusted.localeCompare('cord', undefined, { sensitivity: 'base' }) === 0
}

function isControlMotorised(control: string) {
  const controlAdjusted = control.trim().toLowerCase()
  return controlAdjusted.localeCompare('lithium-ion', undefined, { sensitivity: 'base' }) === 0
}
