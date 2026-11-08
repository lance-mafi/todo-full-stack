import db from './connection.ts'

export function getTodos() {
  return db('todos').select('*').orderBy('id')
}

export async function createTodo(title: string): Promise<number> {
  const [todo] = await db('todos').insert({ title }).returning('id')
  return todo.id
}

export function updateTodoCompleted(id: number, completed: boolean) {
  return db('todos').where({ id }).update({ completed })
}

export function deleteTodo(id: number) {
  return db('todos').where({ id }).del()
}
