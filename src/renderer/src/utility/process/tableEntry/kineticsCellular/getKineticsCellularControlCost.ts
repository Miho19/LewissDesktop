import {
  FREE_MOTORISATION_NET_PRICE,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { kineticsDestructureControlString } from '@/utility/process/tableEntry/shared/kinetics'
import {
  isKineticsCellularPricingSchedule,
  KineticsCellularPricingSchedule
} from '@shared/types/pricing/kineticsCellular.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { WindowMeasurement } from '@shared/types/Project.types'
import { KineticsCellularSpec } from '@shared/types/spec/kineticsCellular.types'

export const KineticsCellularControlOption = ['cord', 'lithium-ion'] as const

export function getKineticsCellularControlCost(
  control: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsCellularPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Cellular Pricing Schedule required for control cost')

  if (!isControlValid(control)) throw new Error('Control input is invalid')
  if (kineticsCellularIsControlCord(control)) return { cost: 0, netPrice: 0 }

  const motorCost =
    getKineticsCellularMotorCostObject(control, pricingSchedule).cost * WHOLESALE_RATE_MOTOR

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

export function getKineticsCellularMotorCostObject(
  control: string,
  pricingSchedule: KineticsCellularPricingSchedule
) {
  const splitMotor = kineticsDestructureControlString(control)

  const { type } = splitMotor

  const controlArray = pricingSchedule.control
  const motorCostObject = controlArray.find(
    (c) => c.name.localeCompare(type, undefined, { sensitivity: 'base' }) === 0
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

export function kineticsCellularIsControlCord(control: string) {
  return control.trim().toLocaleLowerCase().includes('cord')
}

export function getKineticsCellularControl(
  spec: KineticsCellularSpec,
  windowMeasurement: WindowMeasurement
) {
  const controlLength = windowMeasurement.controlLength || '1000'

  const { motorisation } = spec
  if (motorisation == null) return `Cord / white / ${controlLength}`

  return `Lithium-ion / white / ${controlLength}`
}
