import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import Split from '../components/Split'
import Photo, { hasPhoto } from '../components/Photo'
import Gallery from '../components/Gallery'
import { Updates, Speakers } from '../components/LiveSections'
import { SectionHead, CtaBand } from '../components/Blocks'
import { FIGURES } from '../data/site'
import tn from '../assets/tn.webp'
import th from '../assets/th.webp'
import ck from '../assets/ck.webp'

const EXPLORE = [
  ['/agenda', 'cal', 'Agenda', 'Two days across five halls: keynotes, panels, workshops, Model UN and the Clean Kumari launch.', '40 sessions', 'x-agenda'],
  ['/contests', 'trophy', 'Contests', 'Short film, reels, Cleanathon, Plastathon, culturals, MUN, ideas and startup pitches.', 'Entries close 15 Jan', 'x-contests'],
  ['/showcase', 'bulb', 'Innovation Showcase', 'Six working solutions from across India, presented on the main stage.', 'Apply by 10 Jan', 'x-showcase'],
  ['/showcase#expo', 'stall', 'Green Expo', 'About 40 stalls of products and services for waste, sanitation and circular economy.', 'Apply by 10 Jan', 'x-expo'],
  ['/venue', 'pin', 'Venue & travel', 'Rohini College of Engineering & Technology, Anjugramam, with travel details.', 'Getting there', 'x-venue'],
]

export default function Home() {
  return (
    <Page id="home">
      <Hero />

      <div className="logos"><div className="wrap">
        <p>Hosted and supported by</p>
        <div className="l" data-st>
          <figure><img src={tn} alt="Government of Tamil Nadu emblem" width="180" height="198" /><figcaption>Kanniyakumari District<br />Administration · DRDA</figcaption></figure>
          <figure><img src={th} alt="Thooimai Mission" width="260" height="140" /><figcaption>Mission</figcaption></figure>
          <figure><img src={ck} alt="Clean Kumari" width="180" height="205" /><figcaption>Campaign</figcaption></figure>
        </div>
      </div></div>

      <div className="nums"><div className="wrap">
        {FIGURES.map((f) => <div key={f.label}><b data-n={f.n} data-p={f.p}>{(f.p || '') + f.n}</b><small>{f.label}</small></div>)}
      </div></div>

      <section className="band"><div className="wrap intro">
        <div>
          <p className="kick">About the Confluence</p>
          <Split>A summit on the things every citizen sees every day</Split>
          <p className="lead rv">District leaders from across Tamil Nadu meet national experts, institutions, startups, industry, CSR partners and citizens in Kanniyakumari. The summit formally launches the Clean Kumari Campaign as the first district mission of a Clean Tamil Nadu.</p>
          <div className="cta rv"><Link className="btn" to="/about">About the summit</Link></div>
        </div>
        <div className={hasPhoto('intro') ? 'intro-art has-img' : 'intro-art'}>
          <figure className="intro-img rv"><Photo name="intro" alt="Volunteers clearing waste from a beach" /></figure>
        <div className="pq rv"><b>100 days</b><p>Every block in Kanniyakumari goes on a 100-day plan, and success is judged by what is happening when it ends.</p>
          <ul><li>Cleanliness</li><li>Sanitation & waste</li><li>Circular economy</li></ul></div>
        </div>
      </div></section>

      <Updates />

      <section id="explore" className="band"><div className="wrap">
        <SectionHead kick="Explore" title="Everything at the Confluence" lead="Sessions for officials and experts, contests for students and creators, and a stage and an expo for innovators." />
        <div className="xg" data-st>
          {EXPLORE.map(([to, ic, t, p, s, img]) => (
            <Link key={t} className={hasPhoto(img) ? 'xc has-img' : 'xc'} to={to}><div className="xc-img"><Photo name={img} alt="" /></div><i>↗</i><Icon name={ic} /><small>{s}</small><h3>{t}</h3><p>{p}</p></Link>
          ))}
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <SectionHead kick="Key dates" title="Mark your calendar" lead="Applications for the showcase and the expo close first, then contest entries, then the summit opens." />
        <div className="dates"><span id="dline" />
          <div className="dt rv"><b>10 January</b><span>Innovation Showcase and Green Expo applications close</span></div>
          <div className="dt rv"><b>15 January</b><span>Contest entries close</span></div>
          <div className="dt big rv"><b>29–30 January</b><span>The Confluence, Rohini College, Anjugramam</span></div>
        </div>
      </div></section>

      <Speakers />

      <Gallery />

      <CtaBand />
    </Page>
  )
}
