import { nav, site } from '../data/site'
import { isEmail, useForm } from '../hooks/useForm'
import { Socials } from './ui'

const validate = (v) => (isEmail(v.email) ? {} : { email: 'Enter an email address like name@example.com.' })

export default function Footer() {
  const { values, errors, result, change, submit } = useForm({ email: '' }, validate, import.meta.env.VITE_NEWSLETTER_ENDPOINT)

  return (
    <footer className="footer">
      <div className="scallop scallop--top" aria-hidden="true" />
      <div className="wrap footer__grid">
        <div>
          <p className="brand"><span className="brand__mark" aria-hidden="true">S</span>{site.name}</p>
          <p>A restaurant and café for slow mornings, easy lunches and dinners worth dressing up for.</p>
          <Socials site={site} />
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>{nav.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Hours</h2>
          {site.hours.map((h) => <p key={h.days}>{h.days}<br />{h.time}</p>)}
          <h2>Contact</h2>
          <p>{site.address}<br />{site.phone}<br />{site.email}</p>
        </div>
        <form onSubmit={submit} noValidate>
          <h2>Newsletter</h2>
          <p>New dishes and event evenings, about once a month.</p>
          <label htmlFor="news-email" className="sr-only">Email address</label>
          <div className="news">
            <input id="news-email" type="email" name="email" placeholder="Email address" autoComplete="email"
              value={values.email} onChange={change} aria-invalid={!!errors.email} aria-describedby="news-msg" />
            <button className="btn btn--primary" disabled={result?.state === 'sending'}>Subscribe</button>
          </div>
          <p id="news-msg" role="status">
            {errors.email}
            {result?.state === 'sent' && 'Subscribed. Watch your inbox.'}
            {result?.state === 'offline' && 'You are not subscribed yet: sign-ups are not connected.'}
            {result?.state === 'failed' && 'You are not subscribed. Please try again.'}
          </p>
        </form>
      </div>
      <p className="wrap footer__legal">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}
