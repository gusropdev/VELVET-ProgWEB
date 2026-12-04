import app from '@adonisjs/core/services/app'
import type { MultipartFile } from '@adonisjs/core/bodyparser'
import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { promisify } from 'node:util'

const executar = promisify(execFile)

export async function salvarVideoComCapa(video: MultipartFile) {
  const pasta = app.makePath('storage', 'videos')
  const id = randomUUID()
  const nomeVideo = `${id}.mp4`
  const nomeCapa = `${id}.jpg`
  const caminhoVideo = join(pasta, nomeVideo)
  const caminhoCapa = join(pasta, nomeCapa)

  await video.move(pasta, { name: nomeVideo, overwrite: false })

  try {
    await executar('ffmpeg', [
      '-nostdin',
      '-loglevel', 'error',
      '-abort_on', 'empty_output',
      '-i', caminhoVideo,
      '-map', '0:V:0',
      '-frames:v', '1',
      caminhoCapa,
    ], { timeout: 15000 })
  } catch (erro) {
    await rm(caminhoVideo, { force: true })
    await rm(caminhoCapa, { force: true })
    throw erro
  }

  return { nomeVideo, nomeCapa }
}