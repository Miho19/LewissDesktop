import { describe, vi, it, expect } from 'vitest'
import {
  getExampleAccessorySchedule,
  getExamplePricingSchedule,
  getWindowDisplayAndProjectFile,
  tableEntryListMapToWindowTableEntryList
} from '../utility'
import { Blind } from '@shared/types/blind/blind.types'
import { getTableEntryListAsync } from '@/utility/process/tableEntry'
import { SantaFeShutterProcessInputValue } from '@shared/types/process/SubmitSheet.types'
import { getSantaFeShutterExtraListAsync } from '@/utility/process/worksheet/cost/santaFe/getSantaFeShutterExtraList'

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

describe.skip('getSantaFeShutterExtraListAsync', () => {
  const blindType: Blind = 'Santa Fe Normandy Shutter'

  const { windowDisplayList, projectFile } = getWindowDisplayAndProjectFile(blindType)

  it('should return a list of extras', async () => {
    const tableEntryList = await getTableEntryListAsync(blindType, windowDisplayList, projectFile)
    const windowTableEntryList = tableEntryListMapToWindowTableEntryList(blindType, tableEntryList)

    const processInput: SantaFeShutterProcessInputValue = {
      blindType,
      customerName: '',
      factoryInstructions: '',
      installInstructions: '',
      customerNumber: '',
      invoiceNumber: '',
      salesConsultant: ''
    }

    const extraList = await getSantaFeShutterExtraListAsync(
      blindType,
      windowTableEntryList,
      processInput,
      projectFile
    )

    expect(extraList).toBeDefined()
    expect(Array.isArray(extraList)).toBeTruthy()

    if (typeof extraList === 'undefined') expect.fail('extra list is undefined')

    // expect(extraList.length).toBeGreaterThan(0)
    // expect(extraList.find((e) => e.name === 'Designer Colour')).toBeDefined()
    // expect(extraList.find((e) => e.name === 'SmartDial 5Ch Remote')).toBeDefined()
    // expect(extraList.find((e) => e.name === 'ShadeAuto Hub')).toBeDefined()
    // expect(extraList.find((e) => e.name === 'USB Charging Cable')).toBeDefined()
  })
})
