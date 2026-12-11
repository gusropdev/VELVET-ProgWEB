import Video from '#models/video'
import type { HttpContext } from '@adonisjs/core/http'

export default class BoVideosController {

  async index({ view }: HttpContext) {
    const videos = await Video.query().preload('profile').orderBy('created_at', 'desc')
    return view.render('pages/bo/videos/index', { videos })
  }

  async aprovar({ params, response }: HttpContext) {
    const video = await Video.findOrFail(params.id)

    if (video.status === 'pending') {
      video.status = 'published'
      await video.save()
    }

    return response.redirect().toRoute('bo.videos.index')
  }
}
