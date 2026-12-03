import { getExtraMotorProductsAsync } from '@/utility/process/worksheet/cost/kinetics/shared'
import { Blind } from '@shared/types/blind/blind.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { isKineticsMikronwoodTableEntryList } from '@shared/types/tableEntry/kineticsMikronwood.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getKineticsMikronwoodWorksheetExtraCostAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  file: ProjectFile | ProcessFile
) {
  const tableEntryList = windowTableEntryList.map((w) => w.tableEntry)
  if (!isKineticsMikronwoodTableEntryList(tableEntryList)) return undefined

  const extraList = (await getExtraMotorProductsAsync(blindType, tableEntryList, file)) ?? []

  return extraList
}
