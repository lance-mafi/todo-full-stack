// eslint-disable-next-line no-unused-vars
import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTodo } from '../apis/todos.ts'

export default function AddTodo() {
  const [title, setTitle] = useState('')
  const queryClient = useQueryClient()

  const addTodo = useMutation({
    mutationFn: createTodo,
    onSuccess: async () => {
      setTitle('')
      await queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle || addTodo.isPending) return

    addTodo.mutate(trimmedTitle)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="new-todo"
        aria-label="New todo"
        placeholder="What needs to be done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        readOnly={addTodo.isPending}
      />
      <button type="submit" className="add-todo-button">
        Add todo
      </button>
      {addTodo.isError && (
        <p role="alert">Could not add the todo. Try again.</p>
      )}
    </form>
  )
}
