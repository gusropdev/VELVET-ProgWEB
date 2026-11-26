import ProfessionalProfile from '#models/professional_profile'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfessionalProfilesController {
  async create({ view }: HttpContext) {
    return view.render('pages/profiles/create')
  }

  async store({ request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const { displayName, bio, city, category } = request.only([
      'displayName',
      'bio',
      'city',
      'category',
    ])

    await ProfessionalProfile.create({
      userId: user.id,
      displayName,
      bio,
      city,
      category,
    })

    user.role = 'professional'
    await user.save()

    return response.redirect().toRoute('dashboard')
  }
}
