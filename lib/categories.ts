import { getAllCategories } from '@/actions/getAllCategories'

// Returns a map of category names to IDs from the database
export async function getAllCategoriesMap(): Promise<Record<string, string>> {
    const categories = await getAllCategories();
    const map: Record<string, string> = {};
    for (const cat of categories) {
        map[cat.name] = cat.id;
    }
    return map;
}

// Returns the category ID for a given name, or null if not found
export async function getCategoryId(categoryNameOrId: string): Promise<string | null> {
    const categories = await getAllCategories();
    // If it's already an ID, return it if it exists
    const byId = categories.find(cat => cat.id === categoryNameOrId);
    if (byId) return byId.id;
    // Otherwise, try by name
    const byName = categories.find(cat => cat.name === categoryNameOrId);
    return byName ? byName.id : null;
}