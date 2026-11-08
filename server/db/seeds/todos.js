/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  await knex('todos').insert([
    { title: 'Test the todo API', completed: false },
    { title: 'Create the todos table', completed: false },
  ])
}
