import { Blind } from '@shared/types/blind/blind.types'
import { describe, vi, it, expect } from 'vitest'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getExampleProjectFile,
  getWindowTableEntryListFromProjectFile
} from '../utility'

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

describe('getWorksheetCostAsync', () => {
  const blindType: Blind = 'Kinetics Mikronwood 50mm Venetian'

  it('should a worksheet cost object', async () => {
    const projectFile = getExampleProjectFile()
    const windowTableEntryList = await getWindowTableEntryListFromProjectFile(
      blindType,
      projectFile
    )

    const remote = 6
    const charger = 7
    const smartHub = 1

    const extraInput: KineticsProcessSheetInputValue = {
      blindType,
      charger,
      remote,
      smartHub,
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
