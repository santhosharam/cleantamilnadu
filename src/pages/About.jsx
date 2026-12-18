import Page from '../components/Page'
import Split from '../components/Split'
import { PillarArt } from '../components/Icon'
import { PageHeader, SectionHead, CtaBand } from '../components/Blocks'
import { PILLARS, GOALS, HALLS, REG } from '../data/site'

export default function About() {
  return (
    <Page id="about" title="About">
      <PageHeader crumb="About" title="About the Confluence" lead="A national summit given over entirely to cleanliness, sanitation and circular economy, in line with the Vetri Tamizhagam vision." img="h-about" alt="The Thiruvalluvar Statue by the sea at Kanniyakumari" />

      <section className="band"><div className="wrap about">
        <div className="stick">
          <p className="kick">Why Kanniyakumari</p>
          <Split>A summit on the things every citizen sees every day</Split>
          <p className="lead rv">The Clean Tamil Nadu Confluence 2027 brings district leaders from across the State together with national experts, institutions, startups, industry, CSR partners and citizens in Kanniyakumari, where three seas meet. It formally launches the Clean Kumari Campaign as the first district mission of a Clean Tamil Nadu.</p>
        </div>
        <div className="stack">
          {PILLARS.map(([k, h, p, art]) => (
            <div className="pil" key={h}><svg viewBox="0 0 200 200">{PillarArt[art]}</svg><span>{k}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div></section>

      <section className="band" style={{ background: 'var(--soft)' }}><div className="wrap">
        <SectionHead kick="Goals" title="What the Confluence sets out to do" lead="Six outcomes, each measured by what is happening on the ground after the summit." />
        <div className="goals" data-st>{GOALS.map(([h, p]) => <div className="goal" key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></section>

      <section className="band dark"><div className="wrap">
        <SectionHead kick="Format" title="Five halls, one Confluence" lead="Sessions run in parallel, so delegates, students, startups and exhibitors each have a dedicated programme." />
        <div className="hgrid" data-st>{HALLS.map(([h, p], i) => <div className="hall" key={h}><b>{i + 1}</b><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></section>

      <section className="band"><div className="wrap rt">
        <div>
          <p className="kick">By invitation</p><Split>Leadership Roundtable</Split>
          <p className="lead rv">A closed-door session of senior officials, district leaders, CSR heads, institution heads and experts. It turns the Confluence into a concrete action plan for Clean Kumari.</p>
          <a className="btn line dark" href={REG + 'roundtable'}>Request an invitation</a>
        </div>
        <div className="rv"><h3>What it decides</h3><ul><li>Priorities for the 100-day plan</li><li>Which partner takes which block or project</li><li>How results are measured and published</li></ul>
          <div className="when"><b>Day 2</b>, time to be announced · Roundtable Room. Seats are confirmed by email.</div></div>
        <div className="rv"><h3>From table to field</h3><ul><li>Field study by knowledge and institution partners</li><li>Partners signed within the following month</li><li>Best practices recognised every month</li></ul></div>
      </div></section>

      <CtaBand />
    </Page>
  )
}
