import { ProcessFile } from '@shared/types/process/Process.types'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function SubmitInstallWorksheet(
  _windowTableEntryList: WindowTableEntry[],
  _processSheetInputValue: ProcessSheetInputValue,
  _file: ProjectFile | ProcessFile
) {
  throw new Error('Function not implemented')
}
