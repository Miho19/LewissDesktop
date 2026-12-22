import { retrievePricingScheduleAsync } from '@/utility/process/pricingSchedule/retrievePricingSchedule'
import { getKineticsMikronwoodControlCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodControlCost'
import { getKineticsMikronwoodDimensionCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodDimensionCost'
import { getKineticsMikronwoodFasciaCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodFasciaCost'
import { getKineticsMikronwoodHoldDownBracketCost } from '@/utility/process/tableEntry/kineticsMikronwood/getKineticsMikronwoodHoldDownBracketCost'
import { getTableEntryCost } from '@/utility/process/tableEntry/shared/cost'
import { Blind } from '@shared/types/blind/blind.types'
import { isKineticsMikronwoodPricingSchedule } from '@shared/types/pricing/kineticsMikronwood.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { TableEntryCost } from '@shared/types/tableEntry/TableEntry.types'

export async function getKineticsMikronwoodCostAsync(
  blindType: Blind,
  width: number,
  height: number,
  control: string,
  fascia: string,
  holdDownBracket: string,
  butting: string,
  factoryDiscount: FactoryDiscount
) {
  try {
    const pricingSchedule = await retrievePricingScheduleAsync(blindType)
    if (!isKineticsMikronwoodPricingSchedule(pricingSchedule))
      throw new Error('incorrect pricing schedule')

    const costObjectArray: TableEntryCost[] = []

    const dimensionCost = getKineticsMikronwoodDimensionCost(
      width,
      height,
      butting,
      factoryDiscount,
      pricingSchedule
    )
    costObjectArray.push(dimensionCost)

    const controlCost = getKineticsMikronwoodControlCost(control, factoryDiscount, pricingSchedule)
    costObjectArray.push(controlCost)

    const fasciaCost = getKineticsMikronwoodFasciaCost(fascia, factoryDiscount, pricingSchedule)
    costObjectArray.push(fasciaCost)

    const holdDownBracketCost = getKineticsMikronwoodHoldDownBracketCost(
      holdDownBracket,
      factoryDiscount,
      pricingSchedule
    )

    costObjectArray.push(holdDownBracketCost)

    return getTableEntryCost(costObjectArray)
  } catch (error) {
    console.error(error)
    return undefined
  }
}
