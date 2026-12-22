import { Blind } from '@shared/types/blind/blind.types'
import { describe, vi, it, expect } from 'vitest'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getWindowDisplayAndProjectFile,
  tableEntryListMapToWindowTableEntryList
} from '../utility'
import { getTableEntryListAsync } from '@renderer/utility/process/tableEntry'
import { SantaFeShutterProcessInputValue } from '@shared/types/process/SubmitSheet.types'
import { SantaFeShutterBlind } from '@shared/types/blind/santaFe.types'
import { getWorksheetCostAsync } from '@/utility/process/worksheet/cost/getWorksheetCost'

vi.mock(
  '@renderer/utility/process/pricingSchedule/retrievePricingSchedule',
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import('@renderer/utility/process/pricingSchedule/retrievePricingSchedule')
      >()
    return {
      ...actual,
      retrievePricingScheduleAsync: vi
        .fn()
        .mockImplementation((blindType: Blind) => getExamplePricingSchedule(blindType)),
      retrieveAccessorySchedule: vi
        .fn()
        .mockImplementation((blindType: Blind) => getExampleAccessorySchedule(blindType))
    }
  }
)

const input: { blindType: Extract<Blind, SantaFeShutterBlind> }[] = [
  { blindType: 'Santa Fe Normandy Shutter' },
  { blindType: 'Santa Fe Waterproof Woodlore Plus Shutter' },
  { blindType: 'Santa Fe Woodlore Plus Shutter' },
  { blindType: 'Santa Fe Woodlore Shutter' }
]

describe.skip('getWorksheetCostAsync', () => {
  it.each(input)('should return a worksheet object for $blindType', async ({ blindType }) => {
    const { windowDisplayList, projectFile } = getWindowDisplayAndProjectFile(blindType)

    const tableEntryList = await getTableEntryListAsync(blindType, windowDisplayList, projectFile)
    const windowTableEntryList = tableEntryListMapToWindowTableEntryList(blindType, tableEntryList)

    const extraInput: SantaFeShutterProcessInputValue = {
      blindType,
      customerName: '',
      factoryInstructions: '',
      installInstructions: '',
      customerNumber: '',
      invoiceNumber: '',
      salesConsultant: ''
    }

    const result = await getWorksheetCostAsync(
      blindType,
      windowTableEntryList,
      windowTableEntryList,
      extraInput,
      'none',
      projectFile
    )

    expect(result).toBeDefined()

    if (typeof result === 'undefined') expect.fail('result is undefined')

    expect('grossBlindTotal' in result).toBeTruthy()
    expect(result.grossBlindTotal).toBeGreaterThan(0)

    expect('grossGst' in result).toBeTruthy()
    expect(result.grossGst).toBeGreaterThan(0)

    expect('grossTotal' in result).toBeTruthy()
    expect(result.grossTotal).toBeGreaterThan(0)

    expect('extra' in result).toBeTruthy()
  })
})
