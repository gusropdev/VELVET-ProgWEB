import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('professional_profiles', (table) => {
      table.enum('presentation', ['Clássica', 'Autoral', 'Exclusiva']).notNullable().defaultTo('Clássica')
    })
  }

  async down() {
    this.schema.alterTable('professional_profiles', (table) => table.dropColumn('presentation'))
  }
}
