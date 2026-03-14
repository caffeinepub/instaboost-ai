# InstaBoost AI

## Current State
All 10 content generation tools exist as individual React components. They have tool-specific dropdowns (niche, mood, tone, etc.) but no shared "Content Context" field. Content generation is purely local via static lookup maps in `data/content.ts`. The Niche type covers 7 niches: Fashion, Jewelry, Travel, Food, Beauty, Fitness, Business.

## Requested Changes (Diff)

### Add
- `ContentContextField` component in `shared.tsx`: a labeled textarea asking "What is your post about?"
- `contentContext` state to all 10 tool components, placed at the top of each tool's form
- Context-aware content generation: generation functions now accept an optional `context` string and use keyword detection to select more relevant output templates
- 13 additional niches: Photography, Home Decor, Pets, Tech, Health & Wellness, Skincare, Lifestyle, Art & Design, Wedding & Events, Finance, Music, Education, Coaching

### Modify
- All 10 tool components: prepend `ContentContextField` above existing options, pass context to generation call
- `content.ts`: expand Niche type, update all generation functions to accept optional `context`, add `detectNicheFromContext` helper, add niche data for new niches

### Remove
- Nothing removed

## Implementation Plan
1. Add `ContentContextField` to `shared.tsx`
2. Update `content.ts`: add niches, context helper, update all functions
3. Update all 10 tool components to include context field and pass context to generators
