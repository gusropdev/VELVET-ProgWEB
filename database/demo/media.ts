import app from '@adonisjs/core/services/app'
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { link, mkdir, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)

// Publica apenas arquivos completos. Uma segunda execução pode reutilizar o mesmo clipe.
async function publish(source: string, destination: string) {
  try {
    await link(source, destination)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
  }
}

export async function prepareClip(key: string) {
  const folder = app.makePath('storage', 'videos')
  const videoKey = key + '.mp4'
  const thumbnailKey = key + '.jpg'
  const video = join(folder, videoKey)
  const cover = join(folder, thumbnailKey)
  if (existsSync(video) && existsSync(cover)) return { videoKey, thumbnailKey }

  await mkdir(folder, { recursive: true })
  const work = await mkdtemp(join(folder, '.demo-'))
  const ffmpeg = (args: string[]) => run('ffmpeg', ['-nostdin', '-loglevel', 'error', ...args], { cwd: work })
  try {
    if (!existsSync(video)) {
      await ffmpeg(['-f', 'lavfi', '-i', 'color=c=blue:s=360x640:r=24:d=4',
        '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'clip.mp4'])
      await publish(join(work, 'clip.mp4'), video)
    }
    if (!existsSync(cover)) {
      await ffmpeg(['-i', video, '-frames:v', '1', 'cover.jpg'])
      await publish(join(work, 'cover.jpg'), cover)
    }
    return { videoKey, thumbnailKey }
  } finally {
    await rm(work, { recursive: true, force: true })
  }
}
