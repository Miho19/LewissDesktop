import {
  InstallWindowTableEntry,
  InstallWorksheet
} from '@shared/types/worksheet/InstallWorksheet.types'
import { Content } from 'pdfmake'
import { ContentTable, TableCell } from 'pdfmake/interfaces'

export function getInstallWorksheetBlindTitle(worksheet: InstallWorksheet) {
  const { blindType } = worksheet

  const content: Content = {
    text: `${blindType}`,
    bold: true,
    fontSize: 20,
    noWrap: true,
    marginBottom: 15
  }

  return content
}

export function getInstallWorksheetBlindTable(worksheet: InstallWorksheet) {
  const header = getTableHeader(worksheet.windowTableEntryList[0])
  const widthArray = getTableWidthArray(worksheet.windowTableEntryList[0])

  const content: ContentTable = {
    table: {
      headerRows: 1,
      dontBreakRows: true,
      keepWithHeaderRows: 1,
      widths: widthArray,
      body: [header]
    },
    layout: {
      paddingBottom: () => {
        return 5
      },

      paddingTop: () => {
        return 5
      },

      hLineWidth: () => {
        return 1
      },

      vLineWidth: () => {
        return 1
      }
    },
    marginBottom: 14
  }

  const tableData = getTableEntryData(worksheet.windowTableEntryList)
  content.table.body.push(...tableData)

  return content
}

function getTableHeader(windowTableEntry: InstallWindowTableEntry) {
  const { tableEntry } = windowTableEntry

  const columnStringArray = Object.keys(tableEntry)
    .map((key) => {
      if (typeof tableEntry[key] === 'undefined') return undefined
      return capitaliseKey(key)
    })
    .filter((c) => typeof c !== 'undefined')

  const columnContentArray: Content[] = columnStringArray.map((column) => {
    return {
      text: column,
      alignment: 'center',
      verticalAlignment: 'middle',
      fontSize: 9,
      bold: true
    }
  })

  return columnContentArray
}

function capitaliseKey(str: string) {
  return str
    .split(' ')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ')
}

function getTableWidthArray(windowTableEntry: InstallWindowTableEntry) {
  const { tableEntry } = windowTableEntry

  return Object.keys(tableEntry)
    .map((key) => {
      if (typeof tableEntry[key] === 'undefined' || typeof tableEntry[key] === 'object')
        return undefined

      if (key.localeCompare('fabric', undefined, { sensitivity: 'base' }) === 0) {
        return '*'
      }

      if (key.localeCompare('colour', undefined, { sensitivity: 'base' }) === 0) {
        return '*'
      }

      return 'auto'
    })
    .filter((c) => typeof c !== 'undefined')
}

function getTableEntryData(tableEntryList: InstallWindowTableEntry[]) {
  const entries: TableCell[][] = []

  for (const entry of tableEntryList) {
    if (typeof entry === 'undefined') continue
    const output = Object.values(entry.tableEntry)
      .map((value) => {
        if (typeof value === 'object') return undefined
        if (typeof value === 'undefined') return undefined
        const adjustedValue = getAdjustedValue(value)
        const tableCell: TableCell = {
          text: adjustedValue,
          alignment: 'center',
          verticalAlignment: 'middle',
          fontSize: 9
        }

        return tableCell
      })
      .filter((c) => typeof c !== 'undefined')
    entries.push(output)
  }

  return entries
}

function getAdjustedValue(value: string | number) {
  if (typeof value === 'number') {
    if (value === 0) return ' '
    return value.toString()
  }

  if (typeof value !== 'string') throw new Error(`Incorrect value type`)

  if (value.length === 0) return ' '
  if (value === '0') return ' '
  return value
}
