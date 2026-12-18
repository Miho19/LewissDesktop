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

  const blindTotal = getCostTableRow('Blind Subtotal', cost.grossBlindTotal, cost.netBlindTotal)
  const extraList = cost.extra
    .filter((e) => e.quantity > 0 && e.cost > 0)
    .map((e) => {
      const { cost, name, quantity } = e
      const text = `${quantity} x ${name}`
      const value = cost * quantity
      return getCostTableRow(text, value, value)
    })

  table.table.body.push(blindTotal)
  if (extraList.length > 0) table.table.body.push(...extraList)

  if (factoryDiscount !== 'none') {
    const discount = getCostTableRowDiscountName(factoryDiscount, cost)
    table.table.body.push(discount)
  }

  const gst = getCostTableRow('GST', cost.grossGst, cost.netGst)
  table.table.body.push(gst)

  const line: TableCell[] = Array.from({ length: 3 }, () => ({
    text: '',
    border: [false, false, false, true]
  }))

  table.table.body.push(line)

  table.table.body.push([{}, {}, {}])

  const total = getCostTableRow('Total (Inc. GST)', cost.grossTotal, cost.netTotal, true)
  table.table.body.push(total)

  return table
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
    text: `Discount '${factoryDiscount}'`,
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
