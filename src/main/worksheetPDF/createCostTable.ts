import { capString } from '@main/worksheetPDF/shared'
import { FactoryDiscount } from '@shared/types/process/Discount.types'
import { Cost } from '@shared/types/worksheet/Cost.types'
import { TableCell } from 'pdfmake'
import { ContentTable } from 'pdfmake/interfaces'

export function createCostTable(cost: Cost, factoryDiscount: FactoryDiscount) {
  const table: ContentTable = {
    unbreakable: true,
    marginBottom: 14,
    table: {
      headerRows: 0,
      dontBreakRows: true,
      widths: ['auto', '*', '*'],
      body: []
    },
    layout: {
      defaultBorder: false
    }
  }

  const body = getCostTableBody(cost, factoryDiscount)
  table.table.body.push(...body)

  return table
}

function getCostTableBody(cost: Cost, factoryDiscount: FactoryDiscount) {
  switch (factoryDiscount) {
    case 'none':
      return getCostTableNoDiscount(cost)
    case '15%':
    case 'free motorisation':
      return getCostTableDiscountApplied(cost, factoryDiscount)
    default:
      throw new Error(`discount: ${factoryDiscount} is not valid`)
  }
}

function getCostTableDiscountApplied(cost: Cost, factoryDiscount: FactoryDiscount) {
  const body: TableCell[][] = []

  const blindTotal = getCostTableRow('Blind Subtotal', cost.grossBlindTotal, cost.netBlindTotal)
  body.push(blindTotal)

  const extraList = cost.extra
    .filter((e) => e.quantity > 0 && e.cost > 0)
    .map((e) => {
      const { cost, name, quantity } = e
      const text = `${quantity} x ${name}`
      const value = cost * quantity
      return getCostTableRow(text, value, value)
    })

  if (extraList.length > 0) body.push(...extraList)

  const discount = getCostTableRowDiscountName(factoryDiscount, cost)
  body.push(discount)

  const gst = getCostTableRow('GST', cost.grossGst, cost.netGst)
  body.push(gst)

  const line: TableCell[] = Array.from({ length: 3 }, () => ({
    text: '',
    border: [false, false, false, true]
  }))

  body.push(line)

  body.push([{}, {}, {}])

  const total = getCostTableRow('Total (Inc. GST)', cost.grossTotal, cost.netTotal, true)
  body.push(total)

  return body
}

function getCostTableNoDiscount(cost: Cost) {
  const body: TableCell[][] = []

  const blindTotal = getCostTableRow('Blind Subtotal', '', cost.grossBlindTotal)
  body.push(blindTotal)

  const extraList = cost.extra
    .filter((e) => e.quantity > 0 && e.cost > 0)
    .map((e) => {
      const { cost, name, quantity } = e
      const text = `${quantity} x ${name}`
      const value = cost * quantity
      return getCostTableRow(text, value, value)
    })

  if (extraList.length > 0) body.push(...extraList)

  const gst = getCostTableRow('GST', '', cost.grossGst)
  body.push(gst)

  const line: TableCell[] = Array.from({ length: 3 }, () => ({
    text: '',
    border: [false, false, false, true]
  }))

  body.push(line)

  body.push([{}, {}, {}])

  const total = getCostTableRow('Total (Inc. GST)', '', cost.grossTotal, true)
  body.push(total)

  return body
}

function getCostTableRow(
  rowText: string,
  leftValue: string | number,
  rightValue: string | number,
  boldRowText: boolean = false
) {
  const text: TableCell = {
    text: rowText,
    alignment: 'left',
    noWrap: true,
    bold: boldRowText
  }

  const adjustedLeftValue = typeof leftValue === 'number' ? leftValue.toFixed(2) : leftValue

  const leftCell: TableCell = {
    text: adjustedLeftValue,
    alignment: 'right',
    verticalAlignment: 'middle',
    noWrap: true
  }

  const adjustedRightValue = typeof rightValue === 'number' ? rightValue.toFixed(2) : rightValue

  const rightCell: TableCell = {
    text: adjustedRightValue,
    alignment: 'right',
    verticalAlignment: 'middle',
    noWrap: true,
    bold: true
  }

  return [text, leftCell, rightCell]
}

function getCostTableRowDiscountName(factoryDiscount: FactoryDiscount, cost: Cost) {
  const text: TableCell = {
    text: `Discount '${capString(factoryDiscount)}'`,
    alignment: 'left',
    noWrap: true,
    colSpan: 2
  }

  const leftCell: TableCell = {}

  const discountAmount = (cost.netBlindTotal - cost.grossBlindTotal).toFixed(2)

  const rightCell: TableCell = {
    text: discountAmount,
    alignment: 'right',
    verticalAlignment: 'middle',
    noWrap: true,
    bold: true
  }

  return [text, leftCell, rightCell]
}
