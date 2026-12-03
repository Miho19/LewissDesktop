import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  ProcessSheetSubmit,
  ProcessSheetSubmitOption
} from '@shared/types/process/SubmitSheet.types'

type Props = {
  submitType: ProcessSheetSubmit
  setSubmitType: React.Dispatch<React.SetStateAction<ProcessSheetSubmit>>
}

type ProcessSheetSubmitOptionInformation = {
  title: string
  description: string
}

const ProcessSheetSubmitOptionMap: Record<ProcessSheetSubmit, ProcessSheetSubmitOptionInformation> =
  {
    process: {
      title: 'Process',
      description: 'Create worksheet and order PDF'
    },
    install: {
      title: 'Install',
      description: 'Create install PDF'
    }
  }

function OptionFieldSet(props: Props) {
  const { submitType, setSubmitType } = props

  return (
    <FieldSet className="w-full">
      <FieldLegend>Options</FieldLegend>
      <FieldDescription>Customise the process</FieldDescription>
      <RadioGroup
        value={submitType}
        onValueChange={(value) => setSubmitType(value as ProcessSheetSubmit)}
      >
        {ProcessSheetSubmitOption.map((option) => (
          <FieldLabel
            htmlFor={option}
            className="cursor-pointer transition-colors has-data-checked:border-primary/5 has-data-checked:bg-primary/5"
            key={`submit option ${option}`}
          >
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{ProcessSheetSubmitOptionMap[option].title}</FieldTitle>
                <FieldDescription>
                  {ProcessSheetSubmitOptionMap[option].description}
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem value={option} id={option} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}

export default OptionFieldSet
