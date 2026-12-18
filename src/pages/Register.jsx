import Page from '../components/Page'
import Icon from '../components/Icon'
import { PageHeader } from '../components/Blocks'
import { REGISTRATIONS, REG } from '../data/site'
import { photo, REG_PHOTO } from '../data/photos'

export default function Register() {
  return (
    <Page id="register" title="Register">
      <PageHeader crumb="Register" title="Register for the Confluence" lead="Choose how you would like to take part. Every registration receives a Registration ID and a QR pass by email." img="h-register" alt="Students cheering together" />
      <section className="band"><div className="wrap">
        <div className="rg" data-st>
          {REGISTRATIONS.map(([k, ic, g, h, s]) => {
            const [name, alt] = REG_PHOTO[k] || []
            const src = name && photo(name)
            return <a key={k} href={REG + k} className={src ? 'has-img' : ''}>
              {src ? <figure><img src={src} alt={alt} loading="lazy" /></figure> : <Icon name={ic} />}
              <i>↗</i><small>{g}</small><h3>{h}</h3><span>{s}</span>
            </a>
          })}
        </div>
        <div className="how" data-st>
          <div><b>Step 1</b><h3>Fill in the form</h3><p>Each option opens its own short form on the registration system.</p></div>
          <div><b>Step 2</b><h3>Get your pass</h3><p>Your Registration ID and QR pass arrive by email.</p></div>
          <div><b>Step 3</b><h3>Check in</h3><p>Show the QR pass and a photo ID at the desk from 9:00.</p></div>
        </div>
      </div></section>
    </Page>
  )
}
