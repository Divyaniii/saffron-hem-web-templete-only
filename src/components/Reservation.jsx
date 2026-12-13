import { CalendarCheck, Info } from 'lucide-react'
import { site } from '../data/site'
import { img, photos } from '../data/images'
import { isEmail, useForm } from '../hooks/useForm'
import { Field } from './ui'

const today = () => {
  const d = new Date()
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

const initial = { name: '', email: '', phone: '', date: '', time: '', guests: '2', requests: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!isEmail(v.email)) e.email = 'Enter an email address like name@example.com.'
  const digits = v.phone.replace(/\D/g, '')
  if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 8 || digits.length > 15) e.phone = 'Enter a phone number with 8 to 15 digits.'
  if (!v.date) e.date = 'Choose a date.'
  else if (v.date < today()) e.date = 'Choose today or a later date.'
  if (!v.time) e.time = 'Choose a time.'
  else if (v.time < site.firstSeating || v.time > site.lastSeating) e.time = 'We seat guests from 8:00 am to 10:00 pm.'
  else if (v.date === today() && v.time <= new Date().toTimeString().slice(0, 5)) e.time = 'That time has passed. Choose a later one.'
  const g = Number(v.guests)
  if (!Number.isInteger(g) || g < 1 || g > 20) e.guests = 'Enter 1 to 20 guests. For larger groups, call us.'
  return e
}

function Outcome({ result }) {
  if (!result || result.state === 'sending') return null
  const d = result.data
  const summary = `${d.guests} guests on ${d.date} at ${d.time}, for ${d.name}`
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Table request')}&body=${encodeURIComponent(
    `${summary}\nPhone: ${d.phone}\nEmail: ${d.email}\nRequests: ${d.requests || 'None'}`)}`

  if (result.state === 'sent') {
    const confirmed = result.body?.status === 'confirmed'
    return (
      <div className="alert alert--ok">
        <CalendarCheck aria-hidden="true" />
        <div>
          <strong>{confirmed ? 'Booking confirmed' : 'Request received'}</strong>
          <p>{summary}.{confirmed ? '' : ' Your table is not confirmed until we reply.'}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="alert alert--warn">
      <Info aria-hidden="true" />
      <div>
        <strong>Your table is not booked</strong>
        <p>{result.state === 'offline' ? 'Online booking is not connected yet.' : 'We could not reach the booking system.'} Call <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a> or <a href={mailto}>email this request</a>.</p>
      </div>
    </div>
  )
}

export default function Reservation() {
  const { values, errors, result, change, submit } = useForm(initial, validate, import.meta.env.VITE_BOOKING_ENDPOINT)
  const f = (name) => ({ form_id: 'book', name, value: values[name], error: errors[name], onChange: change })

  return (
    <section id="reservations" className="section reserve" aria-labelledby="reserve-title"
      style={{ '--bg': `url(${img(photos.evening, 1800)})` }}>
      <div className="wrap reserve__grid">
        <div className="reserve__intro">
          <h2 id="reserve-title">Save your seat</h2>
          <p>Tell us when you are coming and how many are with you. Mention a birthday, an allergy or a favourite corner and we will plan for it.</p>
          <p>Groups of more than 20: please call {site.phone}.</p>
        </div>
        <form className="card form" onSubmit={submit} noValidate aria-label="Table reservation">
          <Field label="Name" autoComplete="name" {...f('name')} />
          <Field label="Email" type="email" autoComplete="email" {...f('email')} />
          <Field label="Phone number" type="tel" autoComplete="tel" {...f('phone')} />
          <Field label="Number of guests" type="number" min="1" max="20" inputMode="numeric" {...f('guests')} />
          <Field label="Date" type="date" min={today()} {...f('date')} />
          <Field label="Time" type="time" min={site.firstSeating} max={site.lastSeating} {...f('time')} />
          <div className="span"><Field label="Special requests" as="textarea" rows="3" maxLength="500" optional {...f('requests')} /></div>
          <button className="btn btn--primary span" disabled={result?.state === 'sending'}>
            {result?.state === 'sending' ? 'Sending request' : 'Request table'}
          </button>
          <div className="span" role="status"><Outcome result={result} /></div>
        </form>
      </div>
    </section>
  )
}
