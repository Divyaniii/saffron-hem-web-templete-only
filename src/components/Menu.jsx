import { useState } from 'react'
import { Award, Leaf } from 'lucide-react'
import { categories, menu } from '../data/menu'
import { Diet, Photo } from './ui'

export default function Menu() {
  const [category, setCategory] = useState(categories[0])
  const [vegOnly, setVegOnly] = useState(false)
  const shown = menu.filter((d) => (category === 'All' || d.category === category) && (!vegOnly || d.veg))

  return (
    <section id="menu" className="section menu" aria-labelledby="menu-title">
      <div className="wrap">
        <header className="heading">
          <h2 id="menu-title">Our Menu</h2>
          <p>From the first coffee to the last spoonful. Prices are in rupees and include no service charge.</p>
        </header>
        <div className="menu__controls">
          <div className="tabs" role="group" aria-label="Menu category">
            {[...categories, 'All'].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <button type="button" className="veg-toggle" aria-pressed={vegOnly} onClick={() => setVegOnly(!vegOnly)}>
            <Leaf size={16} aria-hidden="true" /> Vegetarian only
          </button>
        </div>
        <p className="sr-only" role="status">{shown.length} dishes shown</p>
        {shown.length === 0 ? (
          <div className="menu__empty">
            <p>There are no vegetarian dishes in {category} yet.</p>
            <button type="button" className="btn btn--outline" onClick={() => setVegOnly(false)}>Show all {category} dishes</button>
          </div>
        ) : (
          <ul className="dishes" key={`${category}-${vegOnly}`}>
            {shown.map((d) => (
              <li className="dish" key={d.name}>
                <Photo id={d.image} alt={d.name} w={520} h={420} className="dish__photo" />
                <div className="dish__body">
                  <div className="dish__title">
                    <Diet veg={d.veg} />
                    <h3>{d.name}</h3>
                    <span className="price">₹{d.price}</span>
                  </div>
                  <p>{d.description}</p>
                  {d.bestseller && <span className="badge"><Award size={14} aria-hidden="true" /> Bestseller</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="legend"><span><Diet veg /> Vegetarian</span><span><Diet veg={false} /> Non-vegetarian (includes egg)</span></p>
      </div>
    </section>
  )
}
