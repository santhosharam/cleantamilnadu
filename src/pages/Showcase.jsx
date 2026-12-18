import Page from '../components/Page'
import Icon from '../components/Icon'
import Split from '../components/Split'
import { PageHeader, SectionHead, CtaBand } from '../components/Blocks'
import { SHOWCASE_STEPS, EXPO, REG } from '../data/site'
import Photo from '../components/Photo'
import { EXPO_PHOTO } from '../data/photos'

export default function Showcase() {
  return (
    <Page id="showcase" title="Showcase and Green Expo">
      <PageHeader crumb="Showcase & Expo" title="Showcase and Green Expo" lead="A main-stage showcase for six working innovations, and an expo of about 40 stalls for products and services." img="h-showcase" alt="Waste stacked for processing" />
      <section className="band"><div className="wrap sc">
        <div className="six" id="six">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs><linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5b800" /><stop offset="1" stopColor="#a3171c" /></linearGradient></defs>
            <circle cx="100" cy="100" r="96" fill="none" stroke="#e8e1dc" />
            <circle id="ring" cx="100" cy="100" r="96" fill="none" stroke="url(#rg1)" strokeWidth="3" strokeLinecap="round" strokeDasharray="603" strokeDashoffset="0" transform="rotate(-90 100 100)" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#e8e1dc" strokeDasharray="2 6" />
          </svg>
          <b>6</b><small>innovations on the main stage</small>
        </div>
        <div>
          <p className="kick">Open to innovators across India</p>
          <Split>National Innovation Showcase</Split>
          <p className="lead rv" style={{ marginTop: 20 }}>Innovators from across India apply to be one of six working solutions presented on the main stage to administrators from all 38 districts.</p>
          <div className="steps" data-st>{SHOWCASE_STEPS.map(([h, p], i) => <div key={h}><b>{i + 1}</b><span><h3>{h}</h3><p>{p}</p></span></div>)}</div>
          <ul className="req"><li>Open to startups, companies, institutions, NGOs and researchers from any State</li><li>The solution must be working, either piloted or deployed</li><li>Evidence of results (data, photos, user feedback) is required</li></ul>
          <div className="deadline"><a className="btn" href={REG + 'showcase'}>Apply to the showcase</a><span>Applications close 10 January 2027</span></div>
        </div>
      </div></section>
      <section id="expo" className="band" style={{ background: 'var(--soft)' }}><div className="wrap">
        <SectionHead kick="Exhibit" title="Green Expo" lead="About 40 stalls showing products and services in waste management, cleanliness, sanitation and circular economy. Applications are screened." />
        <div className="ex" data-st>{EXPO.map(([ic, h, p]) => <div key={h}><div className="ex-img"><Photo name={EXPO_PHOTO[ic]} alt="" /></div><Icon name={ic} /><h3>{h}</h3><p>{p}</p></div>)}</div>
        <div className="exf rv">
          <ul><li>Stalls must be staffed on both days</li><li>No single-use plastic at the stall</li><li>Allotment is confirmed by email</li><li>Applications close 10 January 2027</li></ul>
          <div className="cta" style={{ margin: 0 }}><a className="btn gold" href={REG + 'stall'}>Apply for a stall</a><a className="btn line" href={REG + 'visitor'}>Visitor pass</a></div>
        </div>
      </div></section>
      <CtaBand />
    </Page>
  )
}
