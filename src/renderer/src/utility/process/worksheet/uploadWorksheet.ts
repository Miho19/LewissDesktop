import { ProcessFile } from '@shared/types/process/Process.types'
import { ProjectFile } from '@shared/types/Project.types'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Worksheet } from '@shared/types/worksheet/Worksheet.types'

export async function uploadWorksheet(worksheet: Worksheet, file: ProjectFile | ProcessFile) {
  const response = await window.api.writeWorksheetToSharePoint(worksheet, file)
  return response
}

export async function uploadInstallWorksheet(
  worksheet: InstallWorksheet,
  file: ProjectFile | ProcessFile
) {
  const response = await window.api.createInstallWorksheetPDF(worksheet, file)
  return response
}
