test('requests the todo with the given ID', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 42, title: 'Finish the project' }),
  }))

  await loadTodo(42)

  expect(fetch).toHaveBeenCalledWith('/api/todos/42')
})