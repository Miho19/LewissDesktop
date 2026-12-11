import { TableEntryCost } from '@shared/types/tableEntry/TableEntry.types'

export function getTableEntryCost(costArray: TableEntryCost[]) {
  const cost = costArray.reduce((acc, curr) => acc + curr.cost, 0)
  const netPrice = costArray.reduce((acc, curr) => acc + curr.netPrice, 0)

  const result: TableEntryCost = {
    cost,
    netPrice
  }

  return result
}
