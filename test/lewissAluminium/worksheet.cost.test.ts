import { Blind } from '@shared/types/blind/blind.types'
import { describe, vi, it, expect } from 'vitest'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getWindowDisplayAndProjectFile,
  tableEntryListMapToWindowTableEntryList
} from '../utility'
import { getTableEntryListAsync } from '@renderer/utility/process/tableEntry'
import { KineticsProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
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

const input: { blindType: Blind }[] = [
  { blindType: "Lewis's 25mm Aluminium Venetian" },
  { blindType: "Lewis's 50mm Aluminium Venetian" }
]

describe.skip('getWorksheetCostAsync', () => {
  it.each(input)('should a worksheet cost object for $blindType', async ({ blindType }) => {
    const { windowDisplayList, projectFile } = getWindowDisplayAndProjectFile(blindType)

    const tableEntryList = await getTableEntryListAsync(blindType, windowDisplayList, projectFile)
    const windowTableEntryList = tableEntryListMapToWindowTableEntryList(blindType, tableEntryList)

    // we need to update tests but later
    const extraInput: KineticsProcessSheetInputValue = {
      blindType: 'Kinetics 10mm Cellular Blind',
      charger: 1,
      remote: 1,
      smartHub: 0,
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
    expect(result.extra.length).toBeGreaterThan(0)
  })
})
