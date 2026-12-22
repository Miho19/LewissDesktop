import { Blind } from '@shared/types/blind/blind.types'
import {
  getExamplePricingSchedule,
  getExampleAccessorySchedule,
  getExampleProjectFile
} from '../utility'
import { afterAll, describe, expect, it, vi } from 'vitest'
import { getProjectFileWindowTableEntryList } from '@/utility/process/windowTableEntry/getProjectFileWindowTableEntryList'

const input: { blindType: Blind }[] = [{ blindType: 'Kinetics 10mm Cellular Blind' }]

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

describe('Project File Window Table Entry List', () => {
  afterAll(() => vi.clearAllMocks())

  it.each(input)(
    'should return a list of window table entry list of $blindType',
    async ({ blindType }) => {
      const projectFile = getExampleProjectFile(blindType)

      const result = await getProjectFileWindowTableEntryList(projectFile)

      expect(result).toBeDefined()
      expect(result.length).toBeGreaterThan(0)
      expect(result.some((w) => w.blindType === blindType)).toBeTruthy()
    }
  )
})
