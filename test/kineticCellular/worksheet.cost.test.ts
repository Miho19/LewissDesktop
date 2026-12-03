import { Blind } from '@shared/types/blind/blind.types'
import { describe, vi, it, expect } from 'vitest'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getWindowDisplayAndProjectFile,
  tableEntryListMapToWindowTableEntryList
} from '../utility'
import { getWorksheetCostAsync } from '@renderer/utility/process/worksheet/cost'
import { getTableEntryListAsync } from '@renderer/utility/process/tableEntry'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import {
  KineticsProcessSheetInputValue,
  ProcessSheetInputValue
} from '@shared/types/process/SubmitSheet.types'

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
  const blindType: Blind = 'Kinetics 10mm Cellular Blind'

  const { windowDisplayList, projectFile } = getWindowDisplayAndProjectFile(blindType)

  it('should a worksheet cost object', async () => {
    const tableEntryList = await getTableEntryListAsync(blindType, windowDisplayList, projectFile)
    const windowTableEntryList = tableEntryListMapToWindowTableEntryList(blindType, tableEntryList)

    const extraInput: KineticsProcessSheetInputValue = {
      blindType,
      charger: 1,
      remote: 1,
      smartHub: 0,
      customerName: '',
      factoryInstructions: '',
      installInstructions: '',
      reference: '',
      salesConsultant: ''
    }

    const result = await getWorksheetCostAsync(
      blindType,
      windowTableEntryList,
      extraInput,
      projectFile
    )

    expect(result).toBeDefined()

    if (typeof result === 'undefined') expect.fail('result is undefined')

    expect('blindTotal' in result).toBeTruthy()
    expect(result.blindTotal).toBeGreaterThan(0)

    expect('gst' in result).toBeTruthy()
    expect(result.gst).toBeGreaterThan(0)

    expect('total' in result).toBeTruthy()
    expect(result.total).toBeGreaterThan(0)
  })
})
