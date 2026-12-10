import { Field, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { ProcessSheetInputValue } from '@shared/types/process/SubmitSheet.types'
import { ChangeEvent } from 'react'

type Props = {
  value: ProcessSheetInputValue
  onInputChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

function InstructionsFieldSet(props: Props) {
  const { value, onInputChange } = props

  return (
    <FieldSet className="min-w-0">
      <FieldLegend>Special Instructions</FieldLegend>

      <Field>
        <FieldLabel htmlFor="factoryInstructions">Factory Instructions</FieldLabel>
        <Textarea
          id="factoryInstructions"
          name="factoryInstructions"
          value={value.factoryInstructions}
          onChange={onInputChange}
          rows={5}
          cols={40}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="installInstructions">Install Instructions</FieldLabel>
        <Textarea
          id="installInstructions"
          name="installInstructions"
          value={value.installInstructions}
          onChange={onInputChange}
          rows={5}
          cols={40}
        />
      </Field>
    </FieldSet>
  )
}

export default InstructionsFieldSet
