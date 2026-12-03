import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'

import { isKineticsCellularTableEntryList } from '@shared/types/tableEntry/kineticsCellular.types'

import { getExtraMotorProductsAsync } from '@renderer/utility/process/worksheet/cost/kinetics/shared'
import { ProcessFile } from '@shared/types/process/Process.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getKineticsCellularWorksheetExtraCostAsync(
  blindType: Blind,
  windowTableEntryList: WindowTableEntry[],
  file: ProjectFile | ProcessFile
) {
  const tableEntryList = windowTableEntryList.map((w) => w.tableEntry)

  if (!isKineticsCellularTableEntryList(tableEntryList)) return undefined

  const extraList = (await getExtraMotorProductsAsync(blindType, tableEntryList, file)) ?? []

  return extraList
}
