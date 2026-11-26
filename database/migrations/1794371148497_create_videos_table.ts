import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'videos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()

      table.integer('professional_profile_id').unsigned().references('id').inTable('professional_profiles').onDelete('CASCADE')
      table.string('title').notNullable()
      table.text('description').nullable()
      table.string('video_url').notNullable()
      table.string('thumbnail_url').nullable()
      table.string('status').notNullable().defaultTo('pending')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}