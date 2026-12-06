import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'
import User from '#models/user'
import ProfessionalProfile from '#models/professional_profile'
import Video from '#models/video'
import { professionals, visitors } from '../demo/profiles.js'
import { prepareClip } from '../demo/media.js'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    const clips: { index: number; title: string; videoKey: string; thumbnailKey: string }[] = []
    for (const edition of [0, 1]) {
      for (const [index, person] of professionals.entries()) {
        const title = edition === 0 ? 'Prazer, ' + person.name.split(' ')[0] : person.topic
        const key = `velvet-demo-${index + 1}-${edition + 1}`
        const media = await prepareClip(key)
        clips.push({ index, title, ...media })
      }
    }

    await db.transaction(async (client) => {
      const password = 'VelvetDemo2026!'
      for (const [index, fullName] of visitors.entries()) {
        const email = `usuario${index + 1}@demo.velvet.test`
        await User.firstOrCreate({ email }, { fullName, password, role: 'user' }, { client })
      }

      const profiles = []
      for (const [index, person] of professionals.entries()) {
        const email = `profissional${index + 1}@demo.velvet.test`
        const user = await User.firstOrCreate({ email }, { fullName: person.name, password, role: 'professional' }, { client })
        const profile = await ProfessionalProfile.firstOrCreate({ userId: user.id }, {
          displayName: person.name, bio: person.bio, city: person.city,
          isVerified: person.verified, presentation: person.presentation,
        }, { client })
        profiles.push(profile)
      }

      for (const clip of clips) {
        await Video.firstOrCreate({ professionalProfileId: profiles[clip.index].id, videoKey: clip.videoKey }, {
          title: clip.title, description: professionals[clip.index].bio, thumbnailKey: clip.thumbnailKey, status: 'published',
        }, { client })
      }
    })
  }
}
