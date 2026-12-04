import ProfessionalProfile from '#models/professional_profile'
import type { HttpContext } from '@adonisjs/core/http'
import { professionalProfileValidator } from '#validators/professional_profile'

export default class ProfessionalProfilesController {
  async show({ params, view }: HttpContext) {
    const profile = await ProfessionalProfile.findOrFail(params.id)

    const videos = await profile
      .related('videos')
      .query()
      .where('status', 'published')
      .orderBy('created_at', 'desc')

    return view.render('pages/profiles/show', { profile, videos })
  }

  async create({ view, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (user.profile) {
      return response.redirect().toRoute('dashboard')
    }

    return view.render('pages/profiles/create')
  }
  async edit({ auth, view, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (!user.profile) {
      return response.redirect().toRoute('profiles.create')
    }

    return view.render('pages/profiles/edit', { profile: user.profile })
  }

  async update({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (!user.profile) {
      return response.redirect().toRoute('profiles.create')
    }

    const { displayName, bio, city, category } = await request.validateUsing(
      professionalProfileValidator
    )

    user.profile.displayName = displayName
    user.profile.bio = bio ?? null
    user.profile.city = city ?? null
    user.profile.category = category ?? null

    await user.profile.save()

    return response.redirect().toRoute('dashboard')
  }


  async store({ request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load('profile')

    if (user.profile) {
      return response.redirect().toRoute('dashboard')
    }

    const { displayName, bio, city, category } = await request.validateUsing(
      professionalProfileValidator
    )

    await ProfessionalProfile.create({
      userId: user.id,
      displayName,
      bio,
      city,
      category,
    })

    if (user.role === 'user') {
      user.role = 'professional'
      await user.save()
    }
    return response.redirect().toRoute('dashboard')
  }
}
