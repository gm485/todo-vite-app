export default async function loadTodoId(id) {
    const response = await fetch(`/api/todos/${id}`)

    if (!response.ok) {
        throw new Error('Failed to load todo')
    }

    const result = await response.json();
    if (result.error) throw new Error(result.error);
    return result.todos ?? [];
}