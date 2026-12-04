import SubmitSheet from '@/components/submitSheet/SubmitSheet'
import { Sheet } from '@/components/ui/sheet'
import { Spinner } from '@/components/ui/spinner'
import WindowFormTable from '@/components/windowTable/WindowFormTable'
import { getBlindTypeFromSpec } from '@/utility/process/windowDisplay/getBlindTypeFromSpec'
import { getWindowDisplayList } from '@/utility/process/windowDisplay/getWindowDisplayList'
import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { WindowDisplay } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Suspense, useState } from 'react'

type Props = {
  file: ProjectFile
}

function WindowTableContainer(props: Props) {
  const { file } = props
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [submitData, setSubmitData] = useState<WindowTableEntry[]>([])

  const windowDisplayList = getWindowDisplayList(file) // redo this
  const map = mapWindowDisplayList(windowDisplayList)

  if (map.size === 0) return <WindowTableContainerEmpty />

  function openSheet(windowTableEntry: WindowTableEntry[]) {
    setSubmitData(windowTableEntry)
    setIsSheetOpen(true)
  }

  function closeSheet() {
    setIsSheetOpen(false)
  }

  const windowTableFormList = getWindowTableFormList(map, file, openSheet)

  return (
    <div className="w-full h-full flex flex-col gap-8">
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <div className="flex flex-col w-full gap-16">{windowTableFormList}</div>
        <SubmitSheet windowTableEntryList={submitData} closeSheet={closeSheet} file={file} />
      </Sheet>
    </div>
  )
}

function getWindowTableFormList(
  map: Map<Blind, WindowDisplay[]>,
  file: ProjectFile,
  openSheet: (WindowTableEntryList: WindowTableEntry[]) => void
) {
  return [...map.entries()].map(([key, value]) => {
    return (
      <Suspense fallback={<WindowTableLoading />} key={`${key}${file.id}`}>
        <WindowFormTable
          blindType={key}
          windowDisplayList={value}
          file={file}
          openSheet={openSheet}
        />
      </Suspense>
    )
  })
}

function WindowTableContainerEmpty() {
  return (
    <div className="w-full h-full flex flex-col gap-8">
      <p className="text-center">No windows to process</p>
    </div>
  )
}

function WindowTableLoading() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center">
      <Spinner />
    </div>
  )
}

function mapWindowDisplayList(windowDisplayList: WindowDisplay[]) {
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

export default WindowTableContainer
