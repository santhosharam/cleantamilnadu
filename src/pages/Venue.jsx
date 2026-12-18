import Page from '../components/Page'
import Icon from '../components/Icon'
import Split from '../components/Split'
import { PageHeader, SectionHead, CtaBand } from '../components/Blocks'
import { FAQ } from '../data/site'
import { useSite } from '../lib/content'

const TRAVEL = [
  ['air', 'By air', 'Thiruvananthapuram International Airport, then by road'],
  ['rail', 'By rail', 'Nagercoil Junction or Kanniyakumari station, then by road'],
  ['road', 'By road', 'Via NH 44 to Kanniyakumari district'],
]

export default function Venue() {
  const { event: EVENT } = useSite()
  return (
    <Page id="venue" title="Venue and travel">
      <PageHeader crumb="Venue" title="Venue and travel" lead={`${EVENT.venue}, ${EVENT.place}.`} img="h-venue" alt="The Kanniyakumari coast" />
      <section className="band"><div className="wrap vn">
        <div>
          <p className="kick">Venue</p><Split>{EVENT.venue}</Split>
          <p className="lead rv">{EVENT.place}</p>
          <a className="btn" href={EVENT.map} target="_blank" rel="noreferrer">Open in Google Maps</a>
          <h3 style={{ marginTop: 44 }}>On the day</h3>
          <ul className="day"><li>The registration desk opens at 9:00 each day</li><li>Bring your QR pass and a photo ID</li><li>The venue is free of single-use plastic, so please carry a water bottle</li><li>Delegates who need help with accommodation can say so when registering</li></ul>
        </div>
        <div>
          <h3>Getting there</h3>
          <div className="tr" data-st>{TRAVEL.map(([ic, h, p]) => <div key={h}><Icon name={ic} /><span><b>{h}</b><span>{p}</span></span></div>)}</div>
          <p className="mail">Help desk: <a href={`mailto:${EVENT.email}`}>{EVENT.email}</a></p>
        </div>
      </div></section>
      <section className="band" style={{ background: 'var(--soft)' }}><div className="wrap">
        <SectionHead kick="Questions" title="Frequently asked" lead={`Anything else? Write to the help desk at ${EVENT.email}.`} />
        <div className="faq" data-st>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>
      <CtaBand />
    </Page>
  )
}
