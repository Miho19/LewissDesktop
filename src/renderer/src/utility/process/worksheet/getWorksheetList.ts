import { Blind } from '@shared/types/blind/blind.types'
import { WindowDisplay } from '@shared/types/WindowDisplay.types'
import { getBlindTypeFromSpec } from '../windowDisplay/getBlindTypeFromSpec'

export function mapWindowDisplayList(windowDisplayList: WindowDisplay[]) {
  const map: Map<Blind, WindowDisplay[]> = new Map()

  for (const w of windowDisplayList) {
    const { spec } = w
    const blindType = getBlindTypeFromSpec(spec)

    if (typeof blindType === 'undefined') {
      continue
      // throw new Error('Blind type is undefined')
    }

    const current = map.get(blindType)
    if (typeof current === 'undefined') {
      map.set(blindType, [w])
    } else {
      map.set(blindType, [...current, w])
    }
  }

  return map
}
