import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'videos'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('video_key').nullable()
      table.string('thumbnail_key').nullable()
      table.setNullable('video_url')
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropNullable('video_url')
      table.dropColumn('thumbnail_key')
      table.dropColumn('video_key')
    })
  }
}