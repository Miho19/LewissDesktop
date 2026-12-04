import { createColumn, createHorizontalLineWithText } from '@main/worksheetPDF/shared'
import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Column, Content } from 'pdfmake/interfaces'

/**
 * Move logo to bottom right
 * we make column for customer info <----> worksheet info (ref, blind count, consultant name, consultant phone, consultant email, newBuild )
 */

export function getInstallWorksheetInformation(worksheet: InstallWorksheet) {
  const installWorksheetInformationStack = getWorksheetInformationStack(worksheet)
  const installInstructionStack = getInstallInstructions(worksheet)

  const column: Column = {
    columns: [
      { width: 'auto', stack: installWorksheetInformationStack },
      { text: '', width: '*' },
      { width: 'auto', stack: installInstructionStack }
    ]
  }

  return column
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

function getWorksheetInformationStack(worksheet: InstallWorksheet) {
  const content: Content[] = []

  return content
}

function getColumn(leftName: string, rightValue: string) {
  const key: Column = {
    text: leftName,
    width: 'auto',
    alignment: 'left',
    noWrap: true
  }

  const value: Column = {
    text: rightValue,
    width: ''
  }

  return createColumn(key, value)
}
