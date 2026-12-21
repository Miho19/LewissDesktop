import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Content } from 'pdfmake'
import { ContentTable, TableCell } from 'pdfmake/interfaces'

function capString(str: string) {
  const columnSplitCapitalised = str.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  return columnSplitCapitalised.join(' ')
}

function convertTableEntryToStringArray(tableEntry: TableEntry) {
  return Object.keys(tableEntry)
    .map((column) => {
      if (typeof tableEntry[column] === 'object') return undefined

      return capString(column)
    })
    .filter((k) => typeof k !== 'undefined')
}

function generateTableHeader(tableEntry: TableEntry) {
  const columnStringArray = convertTableEntryToStringArray(tableEntry)

  const tableHeaderArray: Content[] = columnStringArray.map((column) => {
    return {
      text: column,
      alignment: 'center',
      verticalAlignment: 'middle',
      fontSize: 8,
      bold: true
    }
  })

  return tableHeaderArray
}

export function createBlindInformationTable(
  windowTableEntryList: WindowTableEntry[]
): ContentTable {
  const tableEntryList = windowTableEntryList.map((w) => w.tableEntry)

  const tableHeaderArray: Content[] = generateTableHeader(tableEntryList[0])

  const widthArray = createWidthArray(tableEntryList[0])

  const table: ContentTable = {
    table: {
      headerRows: 1,
      dontBreakRows: true,
      keepWithHeaderRows: 1,
      widths: widthArray,
      body: [tableHeaderArray]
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

  const tableEntries = createBlindTableTextData(tableEntryList)

  table.table.body.push(...tableEntries)

  return table
}

function createWidthArray(tableEntry: TableEntry) {
  return Object.keys(tableEntry)
    .map((key) => {
      if (typeof tableEntry[key] === 'object') return undefined

      if (key.localeCompare('fabric', undefined, { sensitivity: 'base' }) === 0) return '*'

      if (key.localeCompare('colour', undefined, { sensitivity: 'base' }) === 0) return '*'

      return 'auto'
    })
    .filter((k) => typeof k !== 'undefined')
}

function createBlindTableTextData(tableEntryList: TableEntry[]): TableCell[][] {
  const entries: TableCell[][] = tableEntryList.map((entry) => {
    const output = Object.values(entry)
      .map((value) => {
        if (typeof value === 'object') return undefined

        if (typeof value === 'undefined') {
          console.log(value)
          return undefined
        }

        const adjustedValue = getAdjustedValue(value)

        const tableCell: TableCell = {
          text: adjustedValue,
          alignment: 'center',
          verticalAlignment: 'middle',
          fontSize: 8
        }

        return tableCell
      })
      .filter((c) => typeof c !== 'undefined')

    return output
  })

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
