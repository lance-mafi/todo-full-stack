import AddTodo from './AddTodo.tsx'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getTodos, updateTodoCompleted, deleteTodo } from '../apis/todos.ts'

function App() {
  const {
    data: todos = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  })

  const queryClient = useQueryClient()

  const updateCompleted = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      updateTodoCompleted(id, completed),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  const removeTodo = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  return (
    <>
      <header className="header">
        <h1>todos</h1>
        <AddTodo />
      </header>
      <section className="main">
        {isPending && <p>Loading todos…</p>}
        {isError && <p role="alert">Could not load todos.</p>}
        {updateCompleted.isError && (
          <p role="alert">Could not update the todo. Try again.</p>
        )}
        {removeTodo.isError && (
          <p role="alert">Could not delete the todo. Try again.</p>
        )}

        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={todo.completed === 1 ? 'completed' : ''}
            >
              <div className="view">
                <input
                  className="toggle"
                  id={`todo-${todo.id}`}
                  type="checkbox"
                  checked={todo.completed === 1}
                  disabled={updateCompleted.isPending}
                  onChange={(event) =>
                    updateCompleted.mutate({
                      id: todo.id,
                      completed: event.currentTarget.checked,
                    })
                  }
                />
                <label htmlFor={`todo-${todo.id}`}>{todo.title}</label>
                <button
                  className="destroy"
                  type="button"
                  aria-label={`Delete ${todo.title}`}
                  disabled={removeTodo.isPending}
                  onClick={() => removeTodo.mutate(todo.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <footer className="footer"></footer>
    </>
  )
}

export default App
