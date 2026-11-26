import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class BoUsersController {
  async index({ view }: HttpContext) {
    const users = await User.query().preload('profile').orderBy('created_at', 'desc')
    return view.render('pages/bo/users/index', { users })
  }
}
