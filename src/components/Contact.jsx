import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { site } from '../data/site'
import { isEmail, useForm } from '../hooks/useForm'
import { Field, Socials } from './ui'

const initial = { name: '', email: '', message: '' }

const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!isEmail(v.email)) e.email = 'Enter an email address like name@example.com.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const { values, errors, result, change, submit } = useForm(initial, validate, import.meta.env.VITE_CONTACT_ENDPOINT)
  const f = (name) => ({ form_id: 'contact', name, value: values[name], error: errors[name], onChange: change })

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <header className="heading">
          <h2 id="contact-title">Visit or write to us</h2>
          <p>Walk-ins are welcome whenever there is a free table.</p>
        </header>
        <div className="contact__grid">
          <div>
            <ul className="details">
              <li><MapPin aria-hidden="true" /><address>{site.address}</address></li>
              <li><Phone aria-hidden="true" /><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Clock aria-hidden="true" /><div>{site.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}</div></li>
            </ul>
            <Socials site={site} />
            <iframe className="map" title="Map showing our location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`} />
          </div>
          <form className="card form" onSubmit={submit} noValidate aria-label="Contact us">
            <div className="span"><Field label="Name" autoComplete="name" {...f('name')} /></div>
            <div className="span"><Field label="Email" type="email" autoComplete="email" {...f('email')} /></div>
            <div className="span"><Field label="Message" as="textarea" rows="6" maxLength="1500" {...f('message')} /></div>
            <button className="btn btn--primary span" disabled={result?.state === 'sending'}>
              {result?.state === 'sending' ? 'Sending message' : 'Send message'}
            </button>
            <p className="span form__status" role="status">
              {result?.state === 'sent' && 'Message sent. We will reply by email.'}
              {result?.state === 'offline' && `Your message was not sent because this form is not connected yet. Email ${site.email} instead.`}
              {result?.state === 'failed' && `Your message was not sent. Try again, or email ${site.email}.`}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
