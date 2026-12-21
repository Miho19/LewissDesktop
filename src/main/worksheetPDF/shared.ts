import { createCostTable } from '@main/worksheetPDF/createCostTable'
import { Blind } from '@shared/types/blind/blind.types'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { Cost } from '@shared/types/worksheet/Cost.types'
import { Customer } from '@shared/types/worksheet/Customer.types'
import { Content } from 'pdfmake'
import { Column, ContentStack, ContentColumns } from 'pdfmake/interfaces'

export function capString(str: string) {
  const columnSplitCapitalised = str.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  return columnSplitCapitalised.join(' ')
}

export function createColumn(leftContent: Content, rightContent: Content) {
  return {
    columns: [leftContent, { text: ' ', width: 'auto' }, rightContent],
    columnGap: 10
  }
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

// function createHorizontalLine(margin: [number, number, number, number] = [0, 0, 0, 10]): Content {
//   const table: Content = {
//     table: {
//       widths: ['*'],
//       body: [['']]
//     },
//     layout: {
//       hLineWidth: (index) => (index === 1 ? 1 : 0),
//       hLineColor: () => '#000000',
//       vLineWidth: () => 0
//     },
//     margin
//   }

//   return table
// }

export function createCostTotalColumn(
  blindType: Blind,
  worksheetCost: Cost,
  instructions: string,
  factoryDiscount: FactoryDiscount
): Column {
  const costTable = createCostTable(worksheetCost, factoryDiscount)

  const instructionStack = createInstructionStack(blindType, instructions)

  const content: Content = {
    columns: [
      { width: 'auto', stack: instructionStack },
      { width: '*', text: ' ' },
      { width: 'auto', ...costTable }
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
