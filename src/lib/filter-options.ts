// The filter checkboxes on the shop pages. `value` must match the slug of a
// collection handle / tag (category), a colour word, or a size in `src/data.ts`.

export const filterOptions: { id: string; name: string; options: { value: string; label: string; checked?: boolean }[] }[] = [
  {
    id: 'category',
    name: 'Category',
    options: [
      { value: 'abayas', label: 'Abayas' },
      { value: 'kaftans', label: 'Kaftans' },
      { value: 'jilbabs-sets', label: 'Jilbabs & Sets' },
      { value: 'hijabs', label: 'Hijabs' },
      { value: 'occasion', label: 'Occasion' },
    ],
  },
  {
    id: 'color',
    name: 'Color',
    options: [
      { value: 'black', label: 'Black' },
      { value: 'white', label: 'White' },
      { value: 'beige', label: 'Beige' },
      { value: 'brown', label: 'Brown' },
      { value: 'green', label: 'Green' },
      { value: 'blue', label: 'Blue' },
      { value: 'pink', label: 'Pink' },
      { value: 'gold', label: 'Gold' },
    ],
  },
  {
    id: 'sizes',
    name: 'Sizes',
    options: [
      { value: '52', label: '52' },
      { value: '54', label: '54' },
      { value: '56', label: '56' },
      { value: '58', label: '58' },
      { value: '60', label: '60' },
      { value: 'standard', label: 'Standard' },
    ],
  },
]
