import app from '@adonisjs/core/services/app'
import type { MultipartFile } from '@adonisjs/core/bodyparser'
import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { promisify } from 'node:util'
import Video from '#models/video'

const executar = promisify(execFile)

export class DuracaoInvalida extends Error { }

async function validarDuracao(caminhoVideo: string) {
  const { stdout } = await executar('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    caminhoVideo,
  ], { timeout: 10000 })

  const segundos = Number(stdout.trim())

  if (!Number.isFinite(segundos) || segundos < 1 || segundos > 60) {
    throw new DuracaoInvalida('Envie um vídeo com duração entre 1 e 60 segundos.')
  }
}

export async function registrarVideoPendente(
  video: MultipartFile,
  perfilId: number,
  titulo: string,
  descricao?: string | null
) {
  const pasta = app.makePath('storage', 'videos')
  const id = randomUUID()
  const nomeVideo = `${id}.mp4`
  const nomeCapa = `${id}.jpg`
  const caminhoVideo = join(pasta, nomeVideo)
  const caminhoCapa = join(pasta, nomeCapa)

  await video.move(pasta, { name: nomeVideo, overwrite: false })

  try {
    await validarDuracao(caminhoVideo)

    await executar('ffmpeg', [
      '-nostdin',
      '-loglevel', 'error',
      '-abort_on', 'empty_output',
      '-i', caminhoVideo,
      '-map', '0:V:0',
      '-frames:v', '1',
      caminhoCapa,
    ], { timeout: 15000 })

    await Video.create({
      professionalProfileId: perfilId,
      title: titulo,
      description: descricao ?? null,
      videoKey: nomeVideo,
      thumbnailKey: nomeCapa,
      status: 'pending',
    })

  } catch (erro) {
    await rm(caminhoVideo, { force: true })
    await rm(caminhoCapa, { force: true })
    throw erro
  }
}

export async function removerVideo(video: Video) {
  const pasta = app.makePath('storage', 'videos')

  if (video.videoKey) {
    await rm(join(pasta, video.videoKey), { force: true })
  }

  if (video.thumbnailKey) {
    await rm(join(pasta, video.thumbnailKey), { force: true })
  }

  await video.delete()
}