import { ChefHat } from 'lucide-react'
import { specials } from '../data/menu'
import { Diet, Photo } from './ui'

export default function Specials() {
  return (
    <section id="specials" className="section specials" aria-labelledby="specials-title">
      <div className="wrap">
        <header className="heading">
          <h2 id="specials-title">Chef’s Specials</h2>
          <p>Four plates the kitchen is proudest of. If it is your first visit, start here.</p>
        </header>
        <div className="specials__grid">
          {specials.map((d, i) => (
            <article className="special" key={d.name}>
              <Photo id={d.image} alt={d.name} w={i === 0 ? 1100 : 700} h={i === 0 ? 1200 : 560} />
              <div className="special__text">
                {i === 0 && <span className="badge"><ChefHat size={14} aria-hidden="true" /> Chef recommends</span>}
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <p className="special__meta"><Diet veg={d.veg} /><span className="price">₹{d.price}</span></p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
