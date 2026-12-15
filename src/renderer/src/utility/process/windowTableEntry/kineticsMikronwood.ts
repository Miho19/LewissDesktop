import { Blind } from '@shared/types/blind/blind.types'
import { Cover, ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetFactoryDiscount } from '@shared/types/process/SubmitSheet.types'
import { WindowMeasurement, ProjectFile } from '@shared/types/Project.types'
import { Spec } from '@shared/types/spec/Spec.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getKineticsMikronwoodWindowTableEntryListAsync(
  blindType: Blind,
  index: number,
  roomName: string,
  spec: Spec,
  cover: Cover,
  window: WindowMeasurement,
  roomId: string,
  windowId: string,
  _file: ProcessFile
) {
  return []
}

export async function getKineticsMikronwoodWindowTableEntryNetPrice(
  windowTableEntryList: WindowTableEntry[],
  factoryDiscount: ProcessSheetFactoryDiscount,
  file: ProjectFile | ProcessFile
) {
  return []
}
