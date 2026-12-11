import Video from '#models/video'
import type { HttpContext } from '@adonisjs/core/http'
import { videoValidator } from '#validators/video'
import { DuracaoInvalida, registrarVideoPendente, removerVideo } from '#services/video_service'
import app from '@adonisjs/core/services/app'

export default class VideosController {

  async index({ view, request }: HttpContext) {
    const q = request.input('q')?.trim()

    const query = Video.query().where('status', 'published').preload('profile')

    if (q) {
      query.where((builder) => {
        builder.whereLike('title', `%${q}%`).orWhereLike('description', `%${q}%`)
      })
    }

    const pagina = Math.max(1, parseInt(request.input('page', '1'), 10) || 1)

    const paginacao = await query
      .orderBy('created_at', 'desc')
      .orderBy('id', 'desc')
      .paginate(pagina, 5)

    paginacao.baseUrl('/videos')
    if (q) {
      paginacao.queryString({ q })
    }

    return view.render('pages/videos/index', {
      videos: paginacao.all(),
      paginacao,
      q,
    })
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

    const { video, title, description } = await request.validateUsing(videoValidator)

    try {
      await registrarVideoPendente(video, user.profile.id, title, description)
    } catch (erro) {
      if (erro instanceof DuracaoInvalida) {
        session.flash('error', erro.message)
      } else {
        console.error('Erro ao registrar o vídeo:', erro)
        session.flash('error', 'Não foi possível salvar o vídeo. Tente novamente.')
      }
      return response.redirect().toRoute('videos.create')
    }

    session.flash('success', 'Vídeo enviado para análise.')
    return response.redirect().toRoute('dashboard')
  }

  async midiaPrivada({ params, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const video = await Video.query()
      .where('id', params.id)
      .preload('profile')
      .firstOrFail()

    const ehDono = video.profile?.userId === user.id
    const ehAdmin = user.role === 'admin'

    if (!ehDono && !ehAdmin) {
      return response.notFound()
    }

    response.header('Cache-Control', 'private, no-store')
    return this.enviarArquivo(video, params.tipo, response)
  }

  async midiaPublica({ params, response }: HttpContext) {
    const video = await Video.query()
      .where('id', params.id)
      .where('status', 'published')
      .firstOrFail()

    return this.enviarArquivo(video, params.tipo, response)
  }

  private enviarArquivo(video: Video, tipo: string, response: HttpContext['response']) {
    let nomeArquivo

    if (tipo === 'video') {
      nomeArquivo = video.videoKey
    } else if (tipo === 'capa') {
      nomeArquivo = video.thumbnailKey
    }

    if (!nomeArquivo) {
      return response.notFound()
    }

    return response.download(app.makePath('storage', 'videos', nomeArquivo))
  }

  async show({ view, params }: HttpContext) {
    const video = await Video.query()
      .where('id', params.id)
      .where('status', 'published')
      .preload('profile')
      .firstOrFail()
    return view.render('pages/videos/show', { video })
  }

  async destroy({ params, auth, response, session }: HttpContext) {
    const user = auth.getUserOrFail()
    const video = await Video.query()
      .where('id', params.id)
      .preload('profile')
      .firstOrFail()

    if (video.profile?.userId !== user.id) {
      return response.forbidden('Só o autor pode remover este vídeo.')
    }

    await removerVideo(video)

    session.flash('success', 'Vídeo removido.')
    return response.redirect().toRoute('dashboard')
  }
}
