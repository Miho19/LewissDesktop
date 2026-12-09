import { createHorizontalLineWithText } from '@main/worksheetPDF/shared'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Content } from 'pdfmake/interfaces'

export function getInstallWorksheetInformation(worksheet: InstallWorksheet) {
  const installInstructionStack = getInstallInstructions(worksheet)

  const content: Content = {
    stack: [installInstructionStack],
    margin: [0, 15, 0, 15]
  }

  return content
}

function getInstallInstructions(worksheet: InstallWorksheet) {
  const { installInstructions } = worksheet

  const content: Content[] = [
    createHorizontalLineWithText('Install Instructions'.toUpperCase(), true, [0, 0, 0, 0])
  ]

  const instructionContent: Content[] = installInstructions.split('\n').map((line) => {
    return { text: line, marginBottom: 5 }
  })

  content.push(instructionContent)

  return content
}
