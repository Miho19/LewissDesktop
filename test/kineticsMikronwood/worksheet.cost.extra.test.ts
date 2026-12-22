import { describe, vi, it, expect } from 'vitest'
import {
  getExampleAccessorySchedule,
  getExamplePricingSchedule,
  getExampleProjectFile,
  getWindowTableEntryListFromProjectFile
} from '../utility'
import { Blind } from '@shared/types/blind/blind.types'

import { KineticsProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { getKineticsExtraListAsync } from '@/utility/process/worksheet/cost/kinetics/getKineticsExtraList'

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
describe('getKineticsExtraListAsync', () => {
  const blindType: Blind = 'Kinetics Mikronwood 50mm Venetian'

  it('should return a list of extras', async () => {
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

    const extraList = await getKineticsExtraListAsync(
      blindType,
      windowTableEntryList,
      extraInput,
      projectFile
    )

    expect(extraList).toBeDefined()
    expect(Array.isArray(extraList)).toBeTruthy()

    if (typeof extraList === 'undefined') expect.fail('extra list is undefined')

    expect(extraList.length).toBeGreaterThan(0)
    expect(extraList.find((e) => e.name === '15 Channel Remote')).toBeDefined()
    expect(extraList.find((e) => e.name === 'USB Charger Cable')).toBeDefined()
  })
})
