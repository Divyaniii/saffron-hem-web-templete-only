import { Photo } from './ui'
import { photos } from '../data/images'

const day = [
  ['Morning coffee and breakfast', 'from 8 am'],
  ['Long, easy lunches', 'from 12 noon'],
  ['Candle-lit dinner', 'from 7 pm'],
]

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <Photo id={photos.hero} alt="" w={2000} eager className="hero__bg" />
      <div className="wrap hero__content">
        <h1 id="hero-title"><span>Good Food.</span> <span>Great Coffee.</span> <span>Beautiful Moments.</span></h1>
        <p>A restaurant and café where the first flat white of the morning and the last dessert of the night get the same care.</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#menu">Explore Our Menu</a>
          <a className="btn btn--ghost" href="#reservations">Reserve a Table</a>
        </div>
        <dl className="hero__day">
          {day.map(([what, when]) => (
            <div key={what}><dt>{what}</dt><dd>{when}</dd></div>
          ))}
        </dl>
      </div>
      <div className="scallop scallop--bottom" aria-hidden="true" />
    </section>
  )
}
