import { VideoSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import ProfessionalProfile from '#models/professional_profile'

export default class Video extends VideoSchema {
    @belongsTo(() => ProfessionalProfile)
    declare profile: BelongsTo<typeof ProfessionalProfile>
}