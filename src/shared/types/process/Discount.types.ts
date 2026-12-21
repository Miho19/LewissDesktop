export const FactoryDiscountWindoware = ['15%', 'free motorisation'] as const

export const FactoryDiscountOption = [...FactoryDiscountWindoware, 'none'] as const

export type FactoryDiscount = (typeof FactoryDiscountOption)[number]
