import { afterEach, describe, expect, test, vi } from 'vitest'
import { loadPriorityTodos } from '../src/lib/api/loadPriorityTodos.js'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('loadPriorityTodos', () => {
  test('returns todos from the API response', async () => {
    const todos = [{ id: 1, title: 'Finish the project', priority: 1 }]

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ todos }),
    })

    await expect(loadPriorityTodos()).resolves.toEqual(todos)
    expect(fetch).toHaveBeenCalledWith('/api/todos/priority')
  })

  test('throws when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
    })

    await expect(loadPriorityTodos()).rejects.toThrow('Failed to load todos')
  })
})
