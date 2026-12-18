import { photo } from '../data/photos'

/* An image from src/assets/photos, or nothing if that photo hasn't been downloaded */
export default function Photo({ name, alt = '', ...rest }) {
  const src = photo(name)
  if (!src) return null
  return <img src={src} alt={alt} loading="lazy" decoding="async" {...rest} />
}

export const hasPhoto = (name) => Boolean(photo(name))
