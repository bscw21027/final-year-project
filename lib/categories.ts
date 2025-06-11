export const CATEGORY_MAP: Record<string, string> = {
    clothing: '6773125d313458ceb6bbe931',
    shoes: '6773125d313458ceb6bbe935',
    electronics: '6773125e313458ceb6bbe939',
    furniture: '6773125e313458ceb6bbe93d',
    sports: '6773125e313458ceb6bbe941',
    beauty: '6773125f313458ceb6bbe945'
}

export function getCategoryId(categoryName: string): string | null {
    return CATEGORY_MAP[categoryName] || null
}