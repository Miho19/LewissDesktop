import {
  FREE_MOTORISATION_NET_PRICE,
  getFactoryDiscountPercentage,
  WHOLESALE_RATE_MAIN,
  WHOLESALE_RATE_MOTOR
} from '@/utility/process/tableEntry'
import {
  isKineticsRollerPricingSchedule,
  KineticsRollerPricingSchedule
} from '@shared/types/pricing/kineticsRoller.types'
import { PricingSchedule } from '@shared/types/pricing/pricingSchedule.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { WindowMeasurement } from '@shared/types/Project.types'
import { KineticsRollerSpec } from '@shared/types/spec/kineticsRoller.types'

export const KineticsRollerControlOption = [
  'Chain FastRise',
  'Lithium-ion Internal',
  'Lithium-ion External',
  'Hardwired Smart Home',
  'Hardwired WiFi Remote Control'
] as const

export const KineticsRollerChainColour = [
  'white',
  'black',
  'grey',
  'cream',
  'nickel',
  'white metal',
  'black metal',
  'stainless steel'
] as const

export const KineticsRollerChainLength = [
  '500',
  '750',
  '1000',
  '1250',
  '1500',
  '1750',
  '2000',
  '2250',
  '2500',
  '2750',
  '3000'
] as const

// control input is type - colour - length

export function getKineticsRollerControlCost(
  control: string,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: PricingSchedule
) {
  if (!isKineticsRollerPricingSchedule(pricingSchedule))
    throw new Error('Kinetics Roller Pricing Schedule required for control cost')

  if (!control || control.trim().length === 0) throw new Error(`control: ${control} is invalid`)

  if (kineticsRollerIsChain(control)) {
    const controlCost = getChainCost(control, pricingSchedule)
    return {
      cost: controlCost,
      netPrice: controlCost * getFactoryDiscountPercentage(factoryDiscount)
    }
  }

  const motorCostObject = getKineticsRollerMotorisationCostObject(control, pricingSchedule)
  if (typeof motorCostObject === 'undefined')
    throw new Error(`failed to retrieve motor cost: ${control}`)

  const motorCost = motorCostObject.cost * WHOLESALE_RATE_MOTOR
  const netPrice = getMotorNetPrice(control, motorCost, factoryDiscount, pricingSchedule)

  return { cost: motorCost, netPrice }
}

function getMotorNetPrice(
  control: string,
  motorCost: number,
  factoryDiscount: FactoryDiscount,
  pricingSchedule: KineticsRollerPricingSchedule
) {
  if (factoryDiscount !== 'free motorisation') return motorCost

  const splitMotor = kineticsRollerDestructureControlString(control)
  if (typeof splitMotor === 'undefined')
    throw new Error(`control: ${control} unable to split control string`)
  const { type } = splitMotor

  const typeQuery = type.trim().toLocaleLowerCase()

  if (typeQuery.includes('internal')) return FREE_MOTORISATION_NET_PRICE

  if (!typeQuery.includes('external')) return motorCost // handles hardwired which does not have a discount

  const controlArray = pricingSchedule.control

  const smallMotor = controlArray.find(
    (c) =>
      c.name.localeCompare('lithium-ion battery motor small', undefined, {
        sensitivity: 'base'
      }) === 0
  )

  if (typeof smallMotor === 'undefined')
    throw new Error(`unable to retrieve lithium-ion battery motor small cost object`)

  const batteryPack = controlArray.find(
    (c) => c.name.localeCompare('external battery pack', undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof batteryPack === 'undefined')
    throw new Error(`unable to retrieve external battery pack cost object`)

  return FREE_MOTORISATION_NET_PRICE + batteryPack.cost * WHOLESALE_RATE_MOTOR
}

// magic values currently

function isControlLengthValid(controlLength: string) {
  if (!controlLength) return false

  const lengthParsed = parseInt(controlLength)
  if (isNaN(lengthParsed)) return false
  if (lengthParsed <= 0) return false
  if (lengthParsed > 5000) return false

  return true
}

export function kineticsRollerIsChain(control: string) {
  return control.trim().toLocaleLowerCase().includes('chain')
}

function getChainCost(control: string, pricingSchedule: KineticsRollerPricingSchedule) {
  const splitChain = kineticsRollerDestructureControlString(control)

  const { colour, length } = splitChain
  if (!isControlLengthValid(length)) throw new Error(`length: ${length} invalid chain length`)

  const baseCost = pricingSchedule.control.find(
    (c) => c.name.localeCompare('chain', undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof baseCost === 'undefined') throw new Error(`unable to find chain cost object`)

  const surchargeColours = pricingSchedule.chainColour
  const foundColour = surchargeColours.find(
    (c) => c.name.localeCompare(colour, undefined, { sensitivity: 'base' }) === 0
  )
  if (typeof foundColour === 'undefined') return baseCost.cost * WHOLESALE_RATE_MAIN

  const lengthParsed = parseInt(length)

  const surcharge = foundColour.cost * (lengthParsed / 1000)

  return (surcharge + baseCost.cost) * WHOLESALE_RATE_MAIN
}

export function kineticsRollerDestructureControlString(control: string): {
  type: string
  colour: string
  length: string
} {
  const split = control.split('/').map((s) => s.trim())
  if (split.length !== 3) throw new Error(`control: ${control} must split into three components`)
  return { type: split[0], colour: split[1], length: split[2] }
}

export function getKineticsRollerMotorisationCostObject(
  control: string,
  pricingSchedule: KineticsRollerPricingSchedule
) {
  const splitMotor = kineticsRollerDestructureControlString(control)

  const { type } = splitMotor

  const motorObject = pricingSchedule.control.find(
    (c) => c.name.localeCompare(type, undefined, { sensitivity: 'base' }) === 0
  )

  if (typeof motorObject === 'undefined')
    throw new Error(`type: ${type} unable to retrieve from pricing schedule`)

  return motorObject
}

export function getKineticsRollerControl(
  spec: KineticsRollerSpec,
  windowMeasurement: WindowMeasurement
) {
  const controlLength = windowMeasurement.controlLength || '1000'

  const { motorisation } = spec
  if (motorisation == null) {
    return `Chain FastRise / ${spec.chainColour} / ${controlLength}`
  }

  if (motorisation.localeCompare('lithium', undefined, { sensitivity: 'base' }) === 0) {
    return `Lithium-ion External / ${spec.chainColour} / ${controlLength}`
  }

  if (motorisation.localeCompare('Lithium built-in', undefined, { sensitivity: 'base' }) === 0) {
    return `Lithium-ion Internal / ${spec.chainColour} / ${controlLength}`
  }

  return `${motorisation} / ${spec.chainColour} / ${controlLength}`
}
