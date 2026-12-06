import { ProfessionalProfileSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import User from '#models/user'
import Video from '#models/video'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

export default class ProfessionalProfile extends ProfessionalProfileSchema {
    get level() {
        if (!this.isVerified) return 'Inicial'
        if (this.presentation === 'Exclusiva') return 'Velvet'
        if (this.presentation === 'Autoral') return 'Privé'
        return 'Verificado'
    }

    @belongsTo(() => User)
    declare user: BelongsTo<typeof User>

    @hasMany(() => Video)
    declare videos: HasMany<typeof Video>
}
