import { toast } from 'sonner'

type ToastDisplayOptions = 'error' | 'success' | 'info'

type Props = {
  id: string
  title: string
  message: string
  type: ToastDisplayOptions
}

const sonnerMap = {
  error: toast.error,
  success: toast.success,
  info: toast.info
}

function ToastMessage(props: Props) {
  const { id, title, message, type } = props

  const toastFunction = sonnerMap[type] ?? toast

  toastFunction(title, {
    id,
    description: getDescription(message)
  })
}

function getDescription(message: string) {
  return <p className="bg-background text-foreground font-sans">{message}</p>
}

export default ToastMessage
