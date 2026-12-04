import ProcessPageTable from '@/components/processPageForm/ProcessPageTable'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { mapProcessFileLineListToBlindType } from '@/utility/process/windowTableEntry/getWindowTableEntryList'
import { Blind } from '@shared/types/blind/blind.types'
import { Line, ProcessFile } from '@shared/types/process/Process.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { Suspense, useRef } from 'react'

// getWindowTableEntryListAsync

type Props = {
  file: ProcessFile
  startProcess: (windowTableEntryList: WindowTableEntry[]) => void
}

export type ProcessTableRefHandler = {
  getData: () => WindowTableEntry[]
}

function ProcessPageForm(props: Props) {
  const { file, startProcess } = props
  const tableRefList = useRef<Map<Blind, ProcessTableRefHandler>>(new Map())

  const map = mapProcessFileLineListToBlindType(file)

  async function onSubmitHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data: WindowTableEntry[] = []
    tableRefList.current.forEach((handle) => {
      data.push(...handle.getData())
    })
    startProcess(data)
  }

  const tableList = getTableList(map, file, tableRefList)

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col gap-16 w-full">
      {tableList}

      {tableRefList.current.size > 0 && (
        <div className="flex w-full justify-end">
          <Button
            type="submit"
            variant="default"
            className="group cursor-pointer transition-all duration-200 hover:bg-primary/90 hover:shadow-md active:scale-[0.98]"
          >
            Submit
          </Button>
        </div>
      )}
    </form>
  )
}

function getTableList(
  map: Map<Blind, Line[]>,
  file: ProcessFile,
  tableRefList: React.RefObject<Map<Blind, ProcessTableRefHandler>>
) {
  return [...map].map(([blindType, lineList]) => {
    return (
      <Suspense
        fallback={TableFallBack(blindType)}
        key={`suspense process file table ${blindType} ${file.scheduleRef}`}
      >
        <ProcessPageTable
          ref={(handle) => {
            if (handle) {
              tableRefList.current.set(blindType, handle)
            }
            return () => {
              tableRefList.current.delete(blindType)
            }
          }}

          blindType={blindType}
          lineList={lineList}
          file={file}
          key={`process file table ${blindType} ${file.scheduleRef}`}
        />
      </Suspense>
    )
  })
}

function TableFallBack(blindType: Blind) {
  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center"
      key={`process page table fallback ${blindType}`}
    >
      <Spinner />
    </div>
  )
}

export default ProcessPageForm
