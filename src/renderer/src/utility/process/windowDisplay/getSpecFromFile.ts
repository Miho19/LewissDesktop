import { getRoom } from '@/utility/process/windowDisplay/getRoom'
import { isProcessFile, ProcessFile } from '@shared/types/process/Process.types'
import { isProjectFile, ProjectFile } from '@shared/types/Project.types'
import { Fit } from '@shared/types/WindowDisplay.types'

export function getSpecFromFile(roomId: string, fit: Fit, file: ProjectFile | ProcessFile) {
  if (typeof roomId !== 'string' || roomId.trim().length === 0) throw new Error(`roomId is invalid`)
  if (typeof fit !== 'string' || fit.trim().length === 0) throw new Error(`Fit is invalid`)

  if (isProcessFile(file)) {
    return getSpecFromProcessFile(roomId, file)
  }

  if (isProjectFile(file)) {
    return getSpecFromProjectFile(roomId, fit, file)
  }

  throw new Error(`File format is not valid`)
}

function getSpecFromProcessFile(roomId: string, file: ProcessFile) {
  const line = file.lines.find(
    (l) => l.roomId.trim().toLocaleLowerCase() === roomId.trim().toLocaleLowerCase()
  )

  if (typeof line === 'undefined') throw new Error(`${roomId} could not be found in Process File`)

  return line.spec
}

function getSpecFromProjectFile(roomId: string, fit: Fit, file: ProjectFile) {
  console.log(`${roomId}`)
  const room = getRoom(roomId, file)
  if (typeof room === 'undefined') throw new Error(`${roomId} could not be found in Project file`)
  if (fit === 'inside') return room.treatment.insideLayer.spec
  return room.treatment.outsideLayer.spec
}
