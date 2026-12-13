import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { img, photos } from '../data/images'
import { Photo } from './ui'

const shots = [
  [photos.lights, 'Dining room under a canopy of lights', 'tall'],
  [photos.spread, 'Weekend breakfast spread'],
  [photos.latteArt, 'Latte art at the coffee bar'],
  [photos.evening, 'Dinner service by low light', 'wide'],
  ['1606313564200-e75d5e30476c', 'Chocolate poured over brownies'],
  [photos.tables, 'Wooden tables ready for lunch', 'tall'],
  ['1691982801133-a3cccc047ded', 'A slice straight from the pan'],
  ['1495474472287-4d71bcdd2085', 'Coffee shared between friends'],
  [photos.dining, 'The formal dining room, set for the evening'],
]

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const step = (by) => setIndex((i) => (i + by + shots.length) % shots.length)

  useEffect(() => {
    const d = dialog.current
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <header className="heading">
          <h2 id="gallery-title">Gallery</h2>
          <p>Plates, cups and corners of the room. Select a photo to see it larger.</p>
        </header>
        <ul className="gallery__grid">
          {shots.map(([id, caption, size], i) => (
            <li key={id} className={size || ''}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Enlarge photo: ${caption}`}>
                <Photo id={id} alt={caption} w={900} />
                <span className="gallery__caption">{caption}<Expand size={16} aria-hidden="true" /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Photo preview" onClose={() => setIndex(null)} onKeyDown={onKey}
        onClick={(e) => e.target === dialog.current && setIndex(null)}>
        {index !== null && (
          <figure>
            <img src={img(shots[index][0], 1600)} alt={shots[index][1]} />
            <figcaption aria-live="polite">{shots[index][1]} ({index + 1} of {shots.length})</figcaption>
            <button type="button" className="lightbox__close" onClick={() => setIndex(null)} aria-label="Close preview"><X /></button>
            <button type="button" className="lightbox__prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
            <button type="button" className="lightbox__next" onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
          </figure>
        )}
      </dialog>
    </section>
  )
}
