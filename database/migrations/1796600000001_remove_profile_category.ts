import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.raw('ALTER TABLE professional_profiles DROP COLUMN category')
  }

  async down() {
    this.schema.alterTable('professional_profiles', (table) => table.string('category').nullable())
  }
}
