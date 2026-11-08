export interface Todo {
  id: number
  title: string
  priority: number
  completed: 0 | 1 | boolean
}

export async function getTodos(): Promise<Todo[]> {
  const response = await fetch('/api/v1/todos')

  if (!response.ok) {
    throw new Error(`Could not load todos (${response.status})`)
  }

  return response.json()
}

export async function createTodo(title: string): Promise<{ id: number }> {
  const response = await fetch('/api/v1/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })

  if (!response.ok) {
    throw new Error(`Could not create todo (${response.status})`)
  }

  return response.json()
}

export async function updateTodoCompleted(
  id: number,
  completed: boolean,
): Promise<void> {
  const response = await fetch(`/api/v1/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  })

  if (!response.ok) {
    throw new Error(`Could not update todo (${response.status})`)
  }
}

export async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`/api/v1/todos/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error(`Could not delete todo (${response.status})`)
  }
}
