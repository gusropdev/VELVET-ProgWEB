import Video from '#models/video'
import type { HttpContext } from '@adonisjs/core/http'
import { videoValidator } from '#validators/video'
import { salvarVideoComCapa } from '#services/video_service'

export default class VideosController {
  async index({ view, request }: HttpContext) {
    const q = request.input('q')?.trim()

    const query = Video.query().where('status', 'published').preload('profile')

    if (q) {
      query.where((builder) => {
        builder.whereLike('title', `%${q}%`).orWhereLike('description', `%${q}%`)
      })
    }

    const videos = await query.orderBy('created_at', 'desc')
    return view.render('pages/videos/index', { videos, q })
  }

  async create({ view, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (!user.profile) {
      return response.redirect().toRoute('profiles.create')
    }

    return view.render('pages/videos/create', { profile: user.profile })
  }

  async store({ request, response, auth, session }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (!user.profile) {
      return response.redirect().toRoute('profiles.create')
    }

    const { video } = await request.validateUsing(videoValidator)

    try {
      await salvarVideoComCapa(video)
      session.flash('success', 'Vídeo salvo e capa gerada.')
    } catch {
      session.flash('error', 'Não foi possível salvar o vídeo e gerar a capa.')
    }

    return response.redirect().toRoute('videos.create')
  }

  async show({ view, params }: HttpContext) {
    const video = await Video.query().where('id', params.id).preload('profile').firstOrFail()
    return view.render('pages/videos/show', { video })
  }
}
