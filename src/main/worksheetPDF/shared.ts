import { Blind } from '@shared/types/blind/blind.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { Cost, Extra } from '@shared/types/worksheet/Cost.types'
import { Customer } from '@shared/types/worksheet/Customer.types'
import { Content } from 'pdfmake'
import {
  TableCellProperties,
  ContentTable,
  Column,
  ContentStack,
  ContentColumns,
  TableCell
} from 'pdfmake/interfaces'

// This file will eventually be redo

export function convertTableEntryToStringArray(tableEntry: TableEntry) {
  return Object.keys(tableEntry)
    .map((column) => {
      if (typeof tableEntry[column] === 'object') return undefined

      const columnSplitCapitalised = column
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      return columnSplitCapitalised.join(' ')
    })
    .filter((k) => typeof k !== 'undefined')
}

function createWidthArray(tableEntry: TableEntry, evenCellLength: boolean) {
  return Object.keys(tableEntry)
    .map((key) => {
      if (typeof tableEntry[key] === 'object') return undefined

      if (evenCellLength) return '*'

      if (key.localeCompare('fabric', undefined, { sensitivity: 'base' }) === 0) return '*'

      if (key.localeCompare('colour', undefined, { sensitivity: 'base' }) === 0) return '*'

      return 'auto'
    })
    .filter((k) => typeof k !== 'undefined')
}

export function generateTableHeader(tableEntry: TableEntry, centerOnPage: boolean) {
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

  if (centerOnPage) {
    tableHeaderArray.unshift(emptyTableContent)
    tableHeaderArray.push(emptyTableContent)
  }

  return tableHeaderArray
}

const emptyTableContent: Content & TableCellProperties = {
  text: '',
  border: [false, false, false, false]
}

type CreateTableOptions = {
  centerOnPage?: boolean
  evenCellLength?: boolean
}

const defaultCreateTableOptions: Required<CreateTableOptions> = {
  centerOnPage: false,
  evenCellLength: false
}

export function createTable(
  tableEntryList: TableEntry[],
  options: CreateTableOptions = {}
): ContentTable {
  const { centerOnPage, evenCellLength } = {
    ...defaultCreateTableOptions,
    ...options
  }

  const tableHeaderArray: Content[] = generateTableHeader(tableEntryList[0], centerOnPage)

  const widthArray = createWidthArray(tableEntryList[0], evenCellLength)

  if (centerOnPage) {
    widthArray.unshift('*')
    widthArray.push('*')
  }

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

  if (centerOnPage) {
    for (const entry of tableEntries) {
      entry.unshift(emptyTableContent)
      entry.push(emptyTableContent)
    }
  }

  table.table.body.push(...tableEntries)

  return table
}

//
export function createBlindTableTextData(tableEntryList: TableEntry[]): TableCell[][] {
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

export function createColumn(leftContent: Content, rightContent: Content) {
  return {
    columns: [leftContent, { text: ' ', width: 'auto' }, rightContent],
    columnGap: 10
  }
}

export function createBlindSubTotalCostColumn(worksheetCost: Cost): Content {
  const blindSubtotalText: Column = {
    text: 'Blind Subtotal',
    width: 'auto',
    alignment: 'left',
    noWrap: true,
    marginBottom: 5
  }

  const blindSubtotalCost = worksheetCost.blindTotal

  const costText: Column = {
    text: blindSubtotalCost.toFixed(2),
    width: '*',
    alignment: 'right',
    noWrap: true,
    marginBottom: 5
  }

  return createColumn(blindSubtotalText, costText)
}

export function createGSTCostColumn(worksheetCost: Cost): Content {
  const GSTText: Column = {
    text: 'GST',
    width: 'auto',
    alignment: 'left',
    noWrap: true
  }

  const GST = worksheetCost.gst

  const costText: Column = {
    text: GST.toFixed(2),
    width: '*',
    alignment: 'right',
    noWrap: true
  }

  return createColumn(GSTText, costText)
}

export function createTotalCostColumn(worksheetCost: Cost): Content {
  const totalText: Column = {
    text: 'Total (Inc. GST)',
    width: 'auto',
    alignment: 'left',
    noWrap: true,
    bold: true
  }

  const total = worksheetCost.total

  const costText: Column = {
    text: total.toFixed(2),
    width: '*',
    alignment: 'right',
    noWrap: true,
    bold: true
  }

  return createColumn(totalText, costText)
}

function getAdditionalProductNameStack(extraList: Extra[]): ContentStack {
  const names: Content = extraList.map((p) => ({
    text: `${p.name} x ${p.quantity}`,
    alignment: 'left',
    width: 'auto',
    noWrap: true,
    marginBottom: 5
  }))

  return { stack: [...names] }
}

function getAdditionalProductCostStack(extraList: Extra[]): ContentStack {
  const costs: Content = extraList.map((p) => ({
    text: `${(p.cost * p.quantity).toFixed(2)}`,
    alignment: 'right',
    width: '*',
    noWrap: true,
    marginBottom: 5
  }))

  return { stack: [...costs] }
}

export function createAdditionalProductCostColumn(worksheetCost: Cost) {
  const extraList = worksheetCost.extra.filter((e) => e.quantity > 0)
  if (extraList.length === 0) return undefined

  const additionalProductNameStack = getAdditionalProductNameStack(extraList)

  const additionalProductCostStack = getAdditionalProductCostStack(extraList)

  return createColumn(additionalProductNameStack, additionalProductCostStack)
}

export function createCustomerInformationColumn(customerInformation: Customer): ContentColumns {
  const { customerName, reference, salesConsultant } = customerInformation

  const leftStack1: ContentStack = {
    stack: [{ text: 'Client', marginBottom: 4 }, { text: 'Reference' }]
  }

  const leftStack2: ContentStack = {
    stack: [{ text: customerName, marginBottom: 4 }, { text: reference }]
  }

  const leftColumn: Column[] = [
    { width: 'auto', ...leftStack1 },
    { width: 'auto', ...leftStack2 }
  ]

  const rightStack1: ContentStack = {
    stack: [{ text: 'Date', marginBottom: 4 }, { text: 'Consultant' }]
  }

  const rightStack2: ContentStack = {
    stack: [
      {
        text: new Date().toLocaleDateString(),
        marginBottom: 4,
        alignment: 'right'
      },
      { text: salesConsultant, alignment: 'right' }
    ]
  }

  const rightColumn: Column[] = [
    { width: 'auto', ...rightStack1 },
    { width: 'auto', ...rightStack2 }
  ]

  const customerInformationColumn: Column[] = [
    { width: 'auto', columns: [...leftColumn], columnGap: 24 },
    { width: '*', text: ' ' },
    { width: 'auto', columns: [...rightColumn], columnGap: 24 }
  ]

  const content: Content = {
    columns: customerInformationColumn,
    marginBottom: 14
  }

  return content
}

function createHorizontalLine(margin: [number, number, number, number] = [0, 0, 0, 10]): Content {
  const table: Content = {
    table: {
      widths: ['*'],
      body: [['']]
    },
    layout: {
      hLineWidth: (index) => (index === 1 ? 1 : 0),
      hLineColor: () => '#000000',
      vLineWidth: () => 0
    },
    margin
  }

  return table
}

export function createCostTotalColumn(
  blindType: Blind,
  worksheetCost: Cost,
  instructions: string
): Column {
  const costStack: Content[] = []

  const blindSubtotalColumn = createBlindSubTotalCostColumn(worksheetCost)
  costStack.push(blindSubtotalColumn)

  const additionalProductColumn = createAdditionalProductCostColumn(worksheetCost)
  if (typeof additionalProductColumn !== 'undefined') {
    costStack.push(additionalProductColumn)
  }

  const gstCostColumn = createGSTCostColumn(worksheetCost)
  costStack.push(gstCostColumn)

  costStack.push(createHorizontalLine())

  const totalCostColumn = createTotalCostColumn(worksheetCost)
  costStack.push(totalCostColumn)

  const instructionStack = createInstructionStack(blindType, instructions)

  const content: Content = {
    columns: [
      { width: 'auto', stack: instructionStack },
      { width: '*', text: ' ' },
      { width: 'auto', stack: costStack }
    ],
    unbreakable: true
  }

  return content
}

export function getDeliverToText(): Content {
  return {
    text: "Please deliver to Lewis's Home Fabrics Ltd, 25 Centennial Highway, Ngauranga, Wellington 6035",
    alignment: 'center',
    margin: [0, 10, 0, 10]
  }
}

export function createHorizontalLineWithText(
  text: string,
  bold: boolean,
  margin: [number, number, number, number] = [0, 0, 0, 0],
  marginBottom: number = 5
) {
  const table: Content = {
    table: {
      widths: ['*'],
      body: [
        [
          {
            text,
            bold,
            border: [false, false, false, true],
            borderColor: ['', '', '', '#000000'],
            fillColor: '#ffffff',
            margin
          }
        ]
      ]
    },
    layout: {
      defaultBorder: false,
      paddingLeft: () => 0,
      paddingRight: () => 0,
      paddingTop: () => 4,
      paddingBottom: () => 4
    },
    marginBottom
  }

  return table
}

// one column
// header
// horizontal line
function createInstructionStack(blindType: Blind, instruction: string) {
  const defaultLineMap: Record<Blind, string> = {
    'Kinetics 10mm Cellular Blind': 'Please use Kinetics stickers on all blinds',
    'Kinetics 20mm Cellular Blind': 'Please use Kinetics stickers on all blinds',
    'Kinetics Sunscreen Roller Blind': 'Please use Kinetics stickers on all blinds',
    'Kinetics Blockout Roller Blind': 'Please use Kinetics stickers on all blinds',
    'Kinetics Light Filtering Roller Blind': 'Please use Kinetics stickers on all blinds',
    "Lewis's 25mm Aluminium Venetian": '',
    "Lewis's 50mm Aluminium Venetian": '',
    "Lewis's 50mm Fauxwood Venetian": '',
    "Lewis's 63mm Fauxwood Venetian": '',
    "Lewis's 50mm Phoenixwood Venetian": '',
    "Lewis's 63mm Phoenixwood Venetian": '',
    'Kinetics Mikronwood 50mm Venetian': '',
    'Santa Fe Woodlore Shutter': '',
    'Santa Fe Woodlore Plus Shutter': '',
    'Santa Fe Waterproof Woodlore Plus Shutter': '',
    'Santa Fe Normandy Shutter': '',
    'Roman Blind': '',
    'Separate Lining': '',
    'Unlined Curtain': '',
    'Lined Curtain': '',
    'Sheer Curtain': '',
    'Interlined Curtain': ''
  }

  const defaultText = defaultLineMap[blindType]

  const content: Content[] = [
    createHorizontalLineWithText('Special Instructions'.toUpperCase(), true, [0, 0, 0, 0])
  ]

  if (defaultText.length !== 0) content.push({ text: defaultText, bold: true, marginBottom: 5 })

  const instructionContent: Content[] = instruction.split('\n').map((line) => {
    return { text: line, marginBottom: 5 }
  })

  return [...content, ...instructionContent]
}
