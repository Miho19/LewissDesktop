import CustomerFieldSet from '@/components/processPageSubmitSheet/CustomerFieldSet'
import { Button } from '@/components/ui/button'
import { Marker, MarkerContent } from '@/components/ui/marker'
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet'
import { Spinner } from '@/components/ui/spinner'
import { ProcessFile } from '@shared/types/process/Process.types'

import { WindowTableEntry } from '@shared/types/WindowTableEntry.types'
import { useState } from 'react'

type Props = {
  windowTableEntryList: WindowTableEntry[]
  closeSheet: () => void
  file: ProcessFile
}

const MAX_PAGE = 2

function ProcessPageSubmitSheet(props: Props) {
  const { windowTableEntryList, closeSheet, file } = props

  const [page, setPage] = useState(0)
  const [isSubmitPending, setIsSubmitPending] = useState(false)

  async function onSubmitHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitPending) {
      console.error('already submitting')
      return
    }

    if (page !== MAX_PAGE) {
      setPage((prev) => prev + 1)
      return
    }

    try {
      setIsSubmitPending(true)
    } catch (error) {
      console.log(error)
    } finally {
      setIsSubmitPending(false)
    }
  }

  function backButtonOnClick() {
    if (page > 0) {
      setPage((prev) => prev - 1)
      return
    }

    closeSheet()
  }

  return (
    <SheetContent side="right" showCloseButton={false}>
      <SheetHeader>
        <SheetTitle>
          <Marker variant={'separator'}>
            <MarkerContent>{file.scheduleRef}</MarkerContent>
          </Marker>
        </SheetTitle>
        <SheetDescription className="w-full flex justify-between items-center"></SheetDescription>
      </SheetHeader>

      <form className="flex w-full px-4" id="create-worksheet-form" onSubmit={onSubmitHandler}>
        {page === 0 && <CustomerFieldSet file={file} />}
      </form>
      <SheetFooter>
        <Button
          variant={'default'}
          type="submit"
          form="create-worksheet-form"
          disabled={isSubmitPending}
          className="gap-4"
        >
          {isSubmitPending && <Spinner />}
          {page !== 2 ? 'Next' : 'Process'}
        </Button>
        <Button variant={'outline'} type="button" onClick={backButtonOnClick}>
          {page !== 0 ? 'Back' : 'Cancel'}
        </Button>
      </SheetFooter>
    </SheetContent>
  )
}

export default ProcessPageSubmitSheet
