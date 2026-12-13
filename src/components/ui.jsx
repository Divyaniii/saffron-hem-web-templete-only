import { useState } from 'react'
import { img } from '../data/images'

/** Lazy image that keeps a warm placeholder if the photo cannot load. */
export function Photo({ id, alt, w = 800, h, eager, className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className={`photo ${className} ${failed ? 'photo--failed' : ''}`}>
      {!failed && (
        <img
          src={img(id, w, h)}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      {failed && alt && <span className="photo__fallback">{alt}</span>}
    </span>
  )
}

export function Diet({ veg }) {
  const label = veg ? 'Vegetarian' : 'Non-vegetarian'
  return <span className={`diet ${veg ? 'diet--veg' : 'diet--non'}`} role="img" aria-label={label} title={label} />
}

export function Field({ label, name, error, as: Tag = 'input', optional, children, ...rest }) {
  const id = `${rest.form_id}-${name}`
  const { form_id, ...props } = rest
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
      <Tag id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
        required={!optional} {...props}>{children}</Tag>
      {error && <p className="field__error" id={`${id}-err`}>{error}</p>}
    </div>
  )
}

// Lucide no longer ships brand logos, so these two follow its stroke style.
const svg = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Instagram = () => (
  <svg {...svg}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.5 6.5h.01" /></svg>
)
export const Facebook = () => (
  <svg {...svg}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
)

export function Socials({ site }) {
  return (
    <div className="socials">
      <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
      <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
    </div>
  )
}
