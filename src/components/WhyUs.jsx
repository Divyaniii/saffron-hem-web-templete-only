import { Armchair, ChefHat, HandHeart, Leaf, Sparkles } from 'lucide-react'

const reasons = [
  [Leaf, 'Fresh Ingredients', 'Produce chosen for the season and used while it is at its best.'],
  [ChefHat, 'Expert Chefs', 'A kitchen that is as careful with a breakfast egg as with a dinner plate.'],
  [Armchair, 'Cozy Ambience', 'Warm light, soft seats and music low enough to talk over.'],
  [HandHeart, 'Quality Service', 'People who remember how you take your coffee.'],
  [Sparkles, 'Unique Flavours', 'Familiar favourites with one thoughtful turn of our own.'],
]

export default function WhyUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="wrap">
        <h2 id="why-title">Why guests choose us</h2>
        <ul className="why__list">
          {reasons.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
