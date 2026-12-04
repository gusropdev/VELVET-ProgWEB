import type { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {
  async index({ view, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (user.profile) {
      await user.profile.load('videos')
    }

    return view.render('pages/dashboard', { user })
  }
}
