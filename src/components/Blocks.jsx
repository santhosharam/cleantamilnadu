import { Link } from 'react-router-dom'
import Split from './Split'
import Photo, { hasPhoto } from './Photo'
import { REG } from '../data/site'

/* Plain header used at the top of every inner page */
export function PageHeader({ crumb, title, lead, img, alt = '' }) {
  const withImg = img && hasPhoto(img)
  return (
    <section className={withImg ? 'ph has-img' : 'ph'}>
      <div className="wrap">
        <div className="ph-txt">
          <p className="crumb"><Link to="/">Home</Link> / {crumb}</p>
          <h1>{title.split(' ').map((w, i) => <span key={i}><span className="mask"><span>{w}</span></span> </span>)}</h1>
          <p className="lead">{lead}</p>
        </div>
        {withImg && <figure className="ph-img"><Photo name={img} alt={alt} loading="eager" /></figure>}
      </div>
    </section>
  )
}

/* Section heading row: kicker + title on the left, lead on the right */
export function SectionHead({ kick, title, lead }) {
  return (
    <div className="sh">
      <div><p className="kick">{kick}</p><Split>{title}</Split></div>
      {lead && <p className="lead rv">{lead}</p>}
    </div>
  )
}

/* Maroon registration band at the end of most pages */
export function CtaBand() {
  return (
    <section className="ctab">
      <div className="wrap">
        <div><Split>Be part of the Confluence</Split><p>Every registration receives a Registration ID and a QR pass by email.</p></div>
        <div className="cta" style={{ margin: 0 }}>
          <Link className="btn gold" to="/register">See registration options</Link>
          <a className="btn line" href={REG + 'delegate'}>Delegate pass</a>
        </div>
      </div>
    </section>
  )
}
