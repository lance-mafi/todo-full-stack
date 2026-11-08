import db from './connection.ts'

export function getTodos() {
  return db('todos').select('*').orderBy('id')
}

export function createTodo(title: string) {
  return db('todos').insert({ title })
}

export function updateTodoCompleted(id: number, completed: boolean) {
  return db('todos').where({ id }).update({ completed })
}

export function deleteTodo(id: number) {
  return db('todos').where({ id }).del()
}
