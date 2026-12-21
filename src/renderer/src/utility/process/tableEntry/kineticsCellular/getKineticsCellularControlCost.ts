import { FREE_MOTORISATION_NET_PRICE, WHOLESALE_RATE_MOTOR } from '@/utility/process/tableEntry'
import { isKineticsCellularPricingSchedule } from '@shared/types/pricing/kineticsCellular.types'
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

  const motorCost = pricingSchedule.control['Lithium-ion'].cost * WHOLESALE_RATE_MOTOR
  const netPrice = getMotorNetPrice(control, motorCost, factoryDiscount)

  return { cost: motorCost, netPrice }
}

function getMotorNetPrice(control: string, motorCost: number, factoryDiscount: FactoryDiscount) {
  if (factoryDiscount !== 'free motorisation') return motorCost

  const splitMotor = kineticsRollerDestructureControlString(control)
  if (typeof splitMotor === 'undefined')
    throw new Error(`control: ${control} unable to split control string`)
  const { type } = splitMotor

  const typeQuery = type.trim().toLocaleLowerCase()

  if (typeQuery.includes('internal')) return FREE_MOTORISATION_NET_PRICE

  return motorCost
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
