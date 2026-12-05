import { Link } from 'react-router-dom'
import { Page, Words } from '../components/Motion'

export default function NotFound() {
  return (
    <Page title="Not found" label="404">
      <section className="wrap page-head nf">
        <p className="eyebrow">404</p>
        <Words as="h1" inView={false} delay={0.9} className="display" text="Nothing detected here." />
        <Link to="/" className="btn">Back to home</Link>
      </section>
      <div className="spacer" />
    </Page>
  )
}
