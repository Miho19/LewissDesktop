import { isProjectFile, ProjectFile } from '@shared/types/Project.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'

export async function getProjectFileWindowTableEntryList(
  file: ProjectFile
): Promise<WindowTableEntry[]> {
  if (typeof file === 'undefined') throw new Error('Project File is undefined')
  if (!isProjectFile(file)) throw new Error('File must be a project file')

  return []
}
