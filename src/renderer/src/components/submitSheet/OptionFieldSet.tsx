import { FieldLegend, FieldSet } from '@/components/ui/field'
import { ProcessSheetSubmit } from '@shared/types/process/SubmitSheet.types'

type Props = {
  submitType: ProcessSheetSubmit
  setSubmitType: React.Dispatch<React.SetStateAction<ProcessSheetSubmit>>
}

function OptionFieldSet(props: Props) {
  const { submitType, setSubmitType } = props

  return (
    <FieldSet className="w-full">
      <FieldLegend>Options</FieldLegend>
    </FieldSet>
  )
}

export default OptionFieldSet
