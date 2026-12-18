import Split from './Split'
import { photo, GALLERY } from '../data/photos'

/* Two rows of photos drifting in opposite directions; hover to pause */
export default function Gallery() {
  const items = GALLERY.filter(([n]) => photo(n))
  if (items.length < 4) return null
  const half = Math.ceil(items.length / 2)
  const rows = [items.slice(0, half), items.slice(half)]
  return (
    <section className="gal band">
      <div className="wrap">
        <div className="sh"><div><p className="kick">On the ground</p><Split>Cleaner streets, shores and habits</Split></div>
          <p className="lead rv">The work the Confluence builds on: volunteers on the coast, segregation at source, and waste turned back into value.</p></div>
      </div>
      {rows.map((row, r) => (
        <div className={`gal-row ${r ? 'rev' : ''}`} key={r} aria-hidden={r ? 'true' : undefined}>
          <div className="gal-track">
            {[...row, ...row].map(([n, cap], i) => (
              <figure key={i}><img src={photo(n)} alt={i < row.length && !r ? cap : ''} loading="lazy" decoding="async" /><figcaption>{cap}</figcaption></figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
