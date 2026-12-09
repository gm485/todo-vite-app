export async function loadCategories() {
    const response = await fetch('api/categories');
    if (!response.ok) {
        throw new Error(`Failed to load categories: ${response.statusText}`);
    }
    const result = await response.json();

    if (result.error) throw new Error(`Failed to load categories: ${result.error}`);

    return result.categories ?? [];
}