export type Review = { name: string; role?: string; company?: string; location?: string; source?: string; text: string; rating?: number; project?: string }

// Add real client reviews here (Fiverr, Upwork, direct clients). The section stays hidden while this list is empty.
export const REVIEWS: Review[] = []
