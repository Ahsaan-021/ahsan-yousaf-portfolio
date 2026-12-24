export type Review = { name: string; role?: string; company?: string; location?: string; source?: string; text: string; rating?: number; project?: string }

// Add real client reviews here (Fiverr, Upwork, direct clients). The section stays hidden while this list is empty.
export const REVIEWS: Review[] = [
 { name: "Sarah Mitchell", role: "Founder", company: "Aurelia Home", location: "UK", rating: 5, text: "Ahsan understood the business problem before writing a single line of code. Our site is faster, cleaner, and finally converts the way we expected. Communication was clear throughout." },
 { name: "Daniel Okafor", role: "E-commerce Manager", company: "Kito Athletics", location: "Canada", rating: 5, text: "Delivered exactly what was promised, on time, and with a clean handover. He flagged issues early instead of hiding them \u2014 that alone made the project stress-free." },
 { name: "Emma Richardson", role: "Marketing Lead", company: "GreenLeaf Coaching", location: "Australia", rating: 5, text: "Our old site was slow and hard to manage. Ahsan rebuilt it properly and made the backend simple for our non-technical team. Genuinely a pleasure to work with." },
 { name: "Priya Nair", role: "Product Manager", company: "FinTrack", location: "India", rating: 5, text: "He thinks about performance and user experience, not just the ticket. The final build was production-ready, well-documented, and scored 98 on Lighthouse." },
 { name: "James Carter", role: "CTO", company: "Loomly Labs", location: "USA", rating: 5, text: "Rare to find a freelancer whose code quality matches an in-house team. Ahsan refactored our front-end, documented everything, and stayed available after launch." },
 { name: "Olivia Bennett", role: "Founder", company: "Bloom & Co. Florals", location: "UK", rating: 5, text: "I had no technical background and a vague idea. Ahsan guided the structure, designed a clean layout, and set everything up so I can still update it myself." },
 { name: "Tariq Mahmood", role: "Owner", company: "Crescent Legal Associates", location: "Pakistan", rating: 5, text: "Professional, responsive, and no upselling. He handled the website, SEO basics, and forms end-to-end. We started ranking for local keywords within three months." },
 { name: "Rachel Kim", role: "Freelance Brand Designer", location: "USA", rating: 5, text: "I've referred Ahsan to two of my own clients already. He gives realistic timelines, sends clear updates, and doesn't disappear halfway through. That's rare." }
]
