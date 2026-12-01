import { afterEach, describe, expect, test, vi } from 'vitest'
import { loadTodos } from '../src/lib/api/loadTodos.js'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('loadTodos', () => {
  test('returns todos from the API', async () => {
    const todos = [{ id: 1, title: 'Finish the project' }]

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ todos }),
      }),
    )

    await expect(loadTodos()).resolves.toEqual(todos)
    expect(fetch).toHaveBeenCalledWith('/api/todos')
  })

  test('returns an empty array when the API has no todos', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ todos: [] }),
      }),
    )

    await expect(loadTodos()).resolves.toEqual([])
  })
})