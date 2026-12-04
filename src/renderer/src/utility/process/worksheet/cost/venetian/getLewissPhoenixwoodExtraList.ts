import { Blind } from '@shared/types/blind/blind.types'
import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getLewissPhoenixwoodExtraListAsync(
  _blindType: Blind,
  _windowTableEntryList: WindowTableEntry[],
  _processInputSheetValue: ProcessSheetInputValue,
  _file: ProjectFile | ProcessFile
) {
  return []
}
