/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.schema.createTable('todos', (table) => {
    table.increments('id')
    table.string('title').notNullable()
    table.integer('priority').notNullable().defaultTo(2)
    table.boolean('completed').notNullable().defaultTo(false)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTable('todos')
}
