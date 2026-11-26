import { ProfessionalProfileSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import User from '#models/user'
import Video from '#models/video'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

export default class ProfessionalProfile extends ProfessionalProfileSchema {
    @belongsTo(() => User)
    declare user: BelongsTo<typeof User>

    @hasMany(() => Video)
    declare videos: HasMany<typeof Video>
}