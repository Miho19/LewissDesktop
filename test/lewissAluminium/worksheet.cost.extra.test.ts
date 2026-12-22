import { describe, vi, it, expect } from 'vitest'
import {
  getExampleAccessorySchedule,
  getExamplePricingSchedule,
  getExampleProjectFile,
  getWindowTableEntryListFromProjectFile
} from '../utility'
import { Blind } from '@shared/types/blind/blind.types'

import { VenetianProcessInputValue } from '@shared/types/process/SubmitSheet.types'
import { VenetianBlind } from '@shared/types/blind/venetian.types'
import { getLewissAluminiumExtraListAsync } from '@/utility/process/worksheet/cost/venetian/getLewissAluminiumExtraList'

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
  blindType: Extract<Blind, Exclude<VenetianBlind, 'Kinetics Mikronwood 50mm Venetian'>>
}[] = [
  { blindType: "Lewis's 25mm Aluminium Venetian" },
  { blindType: "Lewis's 50mm Aluminium Venetian" }
]

describe('getLewissAluminiumExtraListAsync', () => {
  it.each(input)('should return a list of extras for $blindType', async ({ blindType }) => {
    const projectFile = getExampleProjectFile()
    const windowTableEntryList = await getWindowTableEntryListFromProjectFile(
      blindType,
      projectFile
    )

    const processInput: VenetianProcessInputValue = {
      blindType,
      customerName: '',
      factoryInstructions: '',
      installInstructions: '',
      customerNumber: '',
      invoiceNumber: '',
      salesConsultant: ''
    }

    const extraList = await getLewissAluminiumExtraListAsync(
      blindType,
      windowTableEntryList,
      processInput,
      projectFile
    )

    expect(extraList).toBeDefined()
    expect(Array.isArray(extraList)).toBeTruthy()

    if (typeof extraList === 'undefined') expect.fail('extra list is undefined')

    expect(extraList.length).toBe(0)
  })
})
