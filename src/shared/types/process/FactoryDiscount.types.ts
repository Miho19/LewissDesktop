export const FactoryDiscountWindoware = [
  "20% Discount to Lewis's customers",
  'free motorisation'
] as const

export const FactoryDiscountOption = [...FactoryDiscountWindoware, 'none'] as const

export type FactoryDiscount = (typeof FactoryDiscountOption)[number]
