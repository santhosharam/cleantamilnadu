// Photos live in src/assets/photos/ (run `npm run photos` to download them).
// Any photo that is missing is simply left out, so the site still builds without them.
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })
export const photo = (name) => files[`../assets/photos/${name}.webp`]

export const GALLERY = [
  ['g-cleanup', 'Volunteers clearing litter from the shore'],
  ['g-bins', 'Segregation bins for wet, dry and recyclable waste'],
  ['g-boats', 'Fishing boats at the Kanniyakumari coast'],
  ['g-planters', 'Plastic bottles turned into planters'],
  ['g-sweeping', 'Keeping public spaces clean'],
  ['g-bales', 'Plastic baled for recycling'],
  ['g-compost', 'Wet waste back to the soil as compost'],
  ['g-students', 'Students taking the message home'],
  ['g-harbour', 'Harbour life along the coast'],
  ['g-sorting', 'Sorting collected waste on the beach'],
]

// photo shown on each contest card (by registration key) and expo category (by icon)
export const CONTEST_PHOTO = { shortfilm: 'c-shortfilm', reels: 'c-reels', cleanathon: 'g-sorting', plastathon: 'g-planters', cultural: 'c-cultural', mun: 'c-mun', idea: 'c-idea', pitch: 'c-pitch' }
export const EXPO_PHOTO = { bin: 'g-bins', drop: 'g-sweeping', loop: 'g-bales' }

// photo on each card of the Register page (by registration key)
export const REG_PHOTO = {
  delegate: ['h-agenda', 'A full conference hall during a keynote'],
  visitor: ['x-expo', 'Visitors browsing stalls at an expo'],
  roundtable: ['x-showcase', 'Leaders in a small discussion around a whiteboard'],
  shortfilm: ['x-contests', 'Students cheering together'],
  showcase: ['c-pitch', 'A founder pitching to an audience'],
  stall: ['x-expo2', 'An exhibitor stall at a green expo'],
}
