export type Cost = {
  grossBlindTotal: number
  grossGst: number
  grossTotal: number

  netBlindTotal: number
  netGst: number
  netTotal: number

  extra: Extra[]
}

export type Extra = {
  name: string
  quantity: number
  cost: number
}
