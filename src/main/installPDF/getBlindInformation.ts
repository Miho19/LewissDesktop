import { Blind } from '@shared/types/blind/blind.types'
import {
  InstallWindowTableEntry,
  InstallWorksheet
} from '@shared/types/worksheet/InstallWorksheet.types'
import { Content } from 'pdfmake'
import { ContentTable, TableCell } from 'pdfmake/interfaces'

export function getInstallWorksheetBlindContent(worksheet: InstallWorksheet) {
  const map = getWindowTableEntryListMap(worksheet.windowTableEntryList)

  const content: Content[] = []

  for (const [blindType, windowTableEntryList] of map) {
    if (windowTableEntryList.length === 0) continue
    const output = getTablePage(blindType, windowTableEntryList)
    content.push(output)
  }

  return content
}

function getWindowTableEntryListMap(windowTableEntryList: InstallWindowTableEntry[]) {
  const map = new Map<Blind, InstallWindowTableEntry[]>()
  for (const entry of windowTableEntryList) {
    const { blindType } = entry
    const current = map.get(blindType)
    if (typeof current === 'undefined') {
      map.set(blindType, [entry])
    } else {
      map.set(blindType, [...current, entry])
    }
  }

  return map
}

function getTablePage(blindType: Blind, windowTableEntryList: InstallWindowTableEntry[]) {
  const header = getTableHeader(windowTableEntryList[0])
  const widthArray = getTableWidthArray(windowTableEntryList[0])
  const headerTitle = getTableHeaderTitle(blindType, header)

  const table: ContentTable = {
    pageBreak: 'before',
    table: {
      headerRows: 2,
      dontBreakRows: true,
      keepWithHeaderRows: 1,
      widths: widthArray,
      body: [headerTitle, header]
    },
    layout: {
      defaultBorder: false,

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

  const tableData = getTableEntryData(windowTableEntryList)
  table.table.body.push(...tableData)

  return table
}

function getTableHeaderTitle(blindType: Blind, header: TableCell[]) {
  const tableCell: TableCell[] = []

  const title: TableCell = {
    text: `${blindType}`,
    marginBottom: 15,
    fontSize: 28,
    bold: true,
    noWrap: true,
    colSpan: header.length
  }

  tableCell.push(title)

  while (tableCell.length < header.length) tableCell.push({})

  return tableCell
}

function getTableHeader(windowTableEntry: InstallWindowTableEntry) {
  const { tableEntry } = windowTableEntry

  const columnStringArray = Object.keys(tableEntry)
    .map((key) => {
      if (typeof tableEntry[key] === 'undefined') return undefined
      return capitaliseKey(key)
    })
    .filter((c) => typeof c !== 'undefined')

  const columnContentArray: TableCell[] = columnStringArray.map((column) => {
    return {
      text: column,
      alignment: 'center',
      verticalAlignment: 'middle',
      fontSize: 9,
      bold: true,
      border: [true, true, true, true]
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
          fontSize: 9,
          border: [true, true, true, true]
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
