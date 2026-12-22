import { FactoryDiscount } from '@shared/types/process/Discount.types'

export const WHOLESALE_RATE_MAIN = 1.0 - 0.57
export const WHOLESALE_RATE_MOTOR = 1.0 - 0.5
export const FREE_MOTORISATION_NET_PRICE = 35.0

export function getFactoryDiscountPercentage(factoryDiscount: FactoryDiscount) {
  switch (factoryDiscount) {
    case 'none':
      return 1
    case 'free motorisation':
      return 1
    case '15%':
      return 1.0 - 0.15
    default:
      throw new Error(`discount: ${factoryDiscount} is not specified`)
  }
}
