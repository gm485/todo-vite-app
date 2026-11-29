export async function loadPriorityTodos() {
    const response = await fetch('/api/todos/priority')

    if (!response.ok) {
        throw new Error('Failed to load todos')
    }

    const result = await response.json();
    if (result.error) throw new Error(result.error);
    return result.todos ?? [];
}
