import { Blind } from '@shared/types/blind/blind.types'
import { describe, vi, it, expect, afterAll, beforeEach } from 'vitest'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getExampleProjectFile,
  getWindowTableEntryListFromProjectFile
} from '../utility'

import { getWorksheetAsync } from '@/utility/process/worksheet/getWorksheet'
import { KineticsProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { KineticsCellularBlind, KineticsRollerBlind } from '@shared/types/blind/kinetics.types'
import { KineticsMikronwood } from '@shared/types/blind/venetian.types'
import { generateWorksheetPDFAsync } from '@main/worksheetPDF/generateWorksheetPDF'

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

const input: {
  blindType: Extract<Blind, KineticsCellularBlind | KineticsRollerBlind | KineticsMikronwood>
}[] = [
  // { blindType: 'Kinetics 10mm Cellular Blind' },
  // { blindType: 'Kinetics 20mm Cellular Blind' },
  // { blindType: 'Kinetics Blockout Roller Blind' }
  { blindType: 'Kinetics Light Filtering Roller Blind' }
  // { blindType: 'Kinetics Sunscreen Roller Blind' }
]

describe('Kinetics Generate Worksheet PDF', () => {
  afterAll(() => {
    vi.clearAllMocks()
    vi.unstubAllGlobals()
  })

  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        blob: async () => new Blob(['fake iamge blob'], { type: 'image/png' })
      })
    )
  })

  it.each(input)('should return a worksheet pdf for $blindType', async ({ blindType }) => {
    const projectFile = getExampleProjectFile()
    const windowTableEntryList = await getWindowTableEntryListFromProjectFile(
      blindType,
      projectFile
    )

    const extraInput: KineticsProcessSheetInputValue = {
      blindType,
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

    if (windowTableEntryList.length === 0) return

    const worksheet = await getWorksheetAsync(windowTableEntryList, extraInput, 'none', projectFile)
    expect(worksheet).toBeDefined()
    if (typeof worksheet === 'undefined') expect.fail('worksheet is undefined')

    const result = await generateWorksheetPDFAsync(worksheet)
    expect(result).toBeDefined()
  })
})
