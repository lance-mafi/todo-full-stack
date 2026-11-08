import { Router } from 'express'
import {
  getTodos,
  createTodo,
  updateTodoCompleted,
  deleteTodo,
} from '../db/todos.ts'

const router = Router()

router.get('/', async (_req, res, next) => {
  try {
    const todos = await getTodos()
    res.json(todos)
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  const title = req.body?.title

  if (typeof title !== 'string' || title.trim() === '') {
    res.status(400).json({ error: 'Title is required' })
    return
  }

  try {
    const [id] = await createTodo(title.trim())
    res.status(201).json({ id })
  } catch (error) {
    next(error)
  }
})

router.patch('/:id', async (req, res, next) => {
  const id = Number(req.params.id)
  const completed = req.body?.completed

  if (!Number.isSafeInteger(id) || id < 1 || typeof completed !== 'boolean') {
    res.status(400).json({
      error: 'A positive ID and a boolean completed value are required',
    })
    return
  }

  try {
    const updated = await updateTodoCompleted(id, completed)

    if (updated === 0) {
      res.status(404).json({ error: 'Todo not found' })
      return
    }

    res.status(204).end()
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  const id = Number(req.params.id)

  if (!Number.isSafeInteger(id) || id < 1) {
    res.status(400).json({ error: 'A positive todo ID is required' })
    return
  }

  try {
    const deleted = await deleteTodo(id)

    if (deleted === 0) {
      res.status(404).json({ error: 'Todo not found' })
      return
    }

    res.status(204).end()
  } catch (error) {
    next(error)
  }
})

export default router
