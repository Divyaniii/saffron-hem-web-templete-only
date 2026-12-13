import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { site } from '../data/site'

export function Loader() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900)
    return () => clearTimeout(t)
  }, [])
  if (done) return null
  return (
    <div className="loader" aria-hidden="true">
      <span className="loader__cup"><i /><i /><i /></span>
      <span>{site.name}</span>
    </div>
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button type="button" className={`top ${show ? 'top--show' : ''}`} aria-label="Back to top"
      tabIndex={show ? 0 : -1} aria-hidden={!show} onClick={() => window.scrollTo({ top: 0 })}>
      <ArrowUp />
    </button>
  )
}
