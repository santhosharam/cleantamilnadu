import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { PageHeader } from '../components/Blocks'

export default function NotFound() {
  return (
    <Page id="notfound" title="Page not found">
      <PageHeader crumb="Not found" title="Page not found" lead="The page you were looking for doesn't exist." />
      <section className="band"><div className="wrap"><Link className="btn" to="/">Back to the home page</Link></div></section>
    </Page>
  )
}
