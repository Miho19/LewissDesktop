import { getExtraMotorProductsAsync } from '@/utility/process/worksheet/cost/kinetics/shared'
import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { isKineticsMikronwoodTableEntryList } from '@shared/types/tableEntry/kineticsMikronwood.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'

export async function getKineticsMikronwoodWorksheetExtraCostAsync(
  blindType: Blind,
  tableEntryList: TableEntry[],

  file: ProjectFile
) {
  if (!isKineticsMikronwoodTableEntryList(tableEntryList)) return undefined

  const extraList = (await getExtraMotorProductsAsync(blindType, tableEntryList, file)) ?? []

  return extraList
}
