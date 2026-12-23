import { describe, vi, it, expect, afterAll } from 'vitest'

import {
  getExampleAccessorySchedule,
  getExamplePricingSchedule,
  getWindowDisplayAndProjectFile
} from '../utility'

import { getRoom } from '@/utility/process/windowDisplay/getRoom'
import { getWindow } from '@/utility/process/windowDisplay/getWindow'

import type { Blind } from '@shared/types/blind/blind.types'
import { isLewissPhoenixwoodTableEntry } from '@shared/types/tableEntry/lewissPhoenixwood.types'
import { getLewisPhoenixwoodTableEntryAsync } from '@/utility/process/tableEntry/lewissPhoenixwood/getLewissPhoenixwoodTableEntry'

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

describe('getLewissFauxwoodTableEntryAsync', () => {
  afterAll(() => vi.clearAllMocks())

  const entryInput: { blindType: Blind }[] = [
    { blindType: "Lewis's 50mm Phoenixwood Venetian" },
    { blindType: "Lewis's 63mm Phoenixwood Venetian" }
  ]

  it.each(entryInput)(
    'should return a table entry with a cost for a $blindType ',
    async ({ blindType }) => {
      const { projectFile, windowDisplayList } = getWindowDisplayAndProjectFile(blindType)

      const windowDisplay = windowDisplayList[0]

      const room = getRoom(windowDisplay.roomId, projectFile)
      const windowMeasurement = getWindow(windowDisplay.windowId, projectFile)

      if (typeof room === 'undefined' || typeof windowMeasurement === 'undefined')
        expect.fail('undefined room or window')

      const result = await getLewisPhoenixwoodTableEntryAsync(
        blindType,
        0,
        windowDisplay,
        room,
        windowMeasurement,
        [],
        projectFile
      )

      expect(result).toBeDefined()
      expect(Array.isArray(result)).toBeTruthy()

      const tableEntry = result[0]
      expect(tableEntry).toBeDefined()
      expect(isLewissPhoenixwoodTableEntry(tableEntry)).toBeTruthy()
      expect(parseInt(tableEntry.price)).toBeGreaterThan(0)
    }
  )
})
