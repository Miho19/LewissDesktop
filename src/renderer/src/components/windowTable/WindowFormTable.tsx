import ToastMessage from '@/components/toastMessage/ToastMessage'
import { Marker, MarkerContent } from '@/components/ui/marker'
import { getWindowFormTableColumnDef } from '@/components/windowTable/utility/columnDefinitions/getWindowFormTableColumnDef'
import { windowFormTableFeatures } from '@/components/windowTable/utility/features'
import { updateWindowTableEntryData } from '@/components/windowTable/utility/updateData/updateWindowTableEntryData'
import { updateWindowTableEntryCost } from '@/components/windowTable/utility/updatePrice/updateWindowTableEntryCost'
import WindowFormTableFooter from '@/components/windowTable/WindowFormTableFooter'
import WindowTable from '@/components/windowTable/WindowTable'
import { getProjectFileTableEntryListAsync } from '@/utility/process/tableEntry/getProjectFileTableEntryList'
import { Blind } from '@shared/types/blind/blind.types'
import { ProjectFile } from '@shared/types/Project.types'
import { TableEntry } from '@shared/types/tableEntry/TableEntry.types'
import { WindowDisplay } from '@shared/types/WindowDisplay.types'
import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { useSuspenseQuery } from '@tanstack/react-query'
import { RowSelectionState, useTable } from '@tanstack/react-table'
import { useState } from 'react'

type Props = {
  blindType: Blind
  windowDisplayList: WindowDisplay[]
  file: ProjectFile
  openSheet: (WindowTableEntryList: WindowTableEntry[]) => void
}

function WindowFormTable(props: Props) {
  const { blindType, windowDisplayList, file, openSheet } = props

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const {
    data: initialTableData,
    error,
    isFetching
  } = useSuspenseQuery<WindowTableEntry[]>({
    queryKey: [`${blindType}`, `${file.reference}`],
    queryFn: async () => await getWindowTableEntryList(blindType, windowDisplayList, file)
  })

  const [data, setData] = useState(initialTableData)

  async function updateData(rowIndex: number, columnId: string, value: unknown) {
    try {
      const prevData = data.find((_, index) => index === rowIndex)

      if (typeof prevData === 'undefined') return

      const updatedData = updateWindowTableEntryData(prevData, columnId, value)

      const priceUpdatedWindowTableEntry = await updateWindowTableEntryCost(updatedData, file)

      setData((prev) => {
        return prev.map((row, index) => {
          if (index !== rowIndex) return row
          return priceUpdatedWindowTableEntry
        })
      })
    } catch (error) {
      if (error instanceof Error) console.error(error.message)
    }
  }

  const table = useTable({
    features: windowFormTableFeatures,
    columns: getWindowFormTableColumnDef(blindType),
    data: data,
    columnResizeMode: 'onChange',
    defaultColumn: {
      size: 150,
      minSize: 50,
      maxSize: 350
    },
    meta: {
      updateData
    },
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection
    }
  })

  if (error && !isFetching) {
    throw error
  }

  const totalSelected = table.getFilteredSelectedRowModel().rows.length
  const totalRows = table.getFilteredRowModel().rows.length

  const numberOfSelectedRowsString = `${totalSelected} of ${totalRows} selected`

  async function onSubmitHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const WindowTableEntryList = table.getFilteredSelectedRowModel().rows.map((row) => row.original)

    if (WindowTableEntryList.length === 0) {
      ToastMessage({
        id: 'WindowFormTable',
        title: 'Window Form Table',
        message: 'Must select windows to process',
        type: 'info'
      })
      return
    }

    openSheet(WindowTableEntryList)
  }

  const unableToDisplayString = `Unable to display ${windowDisplayList.length} ${windowDisplayList.length > 1 ? 'windows' : 'window'}`

  return (
    <form className="flex flex-col w-full gap-8" onSubmit={onSubmitHandler}>
      <div className="flex w-full justify-between">
        <Marker variant={'separator'}>
          <MarkerContent>{blindType}</MarkerContent>
        </Marker>
      </div>

      {data.length === 0 ? (
        <p className="flex w-full items-center justify-center text-sm text-muted-foreground">
          {unableToDisplayString}
        </p>
      ) : (
        <>
          <WindowTable table={table} />
          <WindowFormTableFooter numberOfSelectedRowsString={numberOfSelectedRowsString} />
        </>
      )}
    </form>
  )
}

async function getWindowTableEntryList(
  blindType: Blind,
  windowDisplayList: WindowDisplay[],
  file: ProjectFile
) {
  // breaking functional programming here but do not know another solution currently

  const entries: WindowTableEntry[] = []

  function createWindowTableEntry(
    blindType: Blind,
    tableEntry: TableEntry,
    roomId: string,
    windowId: string
  ) {
    const newEntry: WindowTableEntry = {
      blindType,
      roomId: roomId,
      windowId: windowId,
      tableEntry
    }

    entries.push(newEntry)
  }

  await getTableEntryListAsync(blindType, windowDisplayList, file, createWindowTableEntry)

  return entries
}

export default WindowFormTable
