import { InstallWorksheet } from '@shared/types/worksheet/InstallWorksheet.types'
import { Content, ContentStack } from 'pdfmake/interfaces'

export function shouldInstallWorksheetExtraListBeDisplayed(worksheet: InstallWorksheet) {
  const { extraList } = worksheet
  return extraList.some((extra) => extra.quantity > 0)
}

export function getInstallWorksheetExtraList(worksheet: InstallWorksheet) {
  const { extraList } = worksheet

  const columnList = extraList
    .filter((extra) => extra.quantity > 0)
    .map((extra) => getContent(extra.name, extra.quantity))

  const content: ContentStack = {
    stack: [...columnList],
    unbreakable: true
  }

  return content
}

function getContent(extraName: string, extraQuantity: number) {
  const content: Content = {
    text: `${extraQuantity} x ${extraName}`,
    alignment: 'left',
    noWrap: true,
    marginBottom: 10
  }
  return content
}
