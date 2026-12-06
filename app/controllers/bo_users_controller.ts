import User from '#models/user'
import ProfessionalProfile from '#models/professional_profile'
import { presentations, reviewProfileValidator } from '#validators/professional_profile'
import type { HttpContext } from '@adonisjs/core/http'

export default class BoUsersController {
  async index({ view }: HttpContext) {
    const users = await User.query().preload('profile').orderBy('created_at', 'desc')
    return view.render('pages/bo/users/index', { users, presentations })
  }

  async avaliarPerfil({ params, request, response, session }: HttpContext) {
    const { verified, presentation } = await request.validateUsing(reviewProfileValidator)
    const profile = await ProfessionalProfile.findOrFail(params.id)
    profile.isVerified = verified ?? false
    profile.presentation = presentation
    await profile.save()
    session.flash('success', `Nível de ${profile.displayName}: ${profile.level}.`)
    return response.redirect().toRoute('bo.users.index')
  }
}
