import { Photo } from './ui'
import { photos } from '../data/images'

const stats = [['12', 'years of cooking'], ['85,000+', 'dishes served'], ['40,000+', 'happy guests']]

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__pictures">
          <Photo id={photos.cafe} alt="Rustic café corner with wooden tables, plants and wicker lamps" w={900} h={1100} className="about__main" />
          <Photo id={photos.latteArt} alt="Barista pouring latte art" w={500} h={500} className="about__inset" />
        </div>
        <div>
          <h2 id="about-title">A table worth lingering at</h2>
          <p className="lead">Saffron Hem began with a simple wish: one place where you could read over coffee at ten, meet a friend for lunch at one and celebrate something at eight.</p>
          <p>So the kitchen keeps all three in mind. Dough is proved slowly, sauces start from whole ingredients and the coffee is ground to order.</p>
          <ul className="about__points">
            <li><strong>Fresh ingredients</strong> bought in small amounts and often.</li>
            <li><strong>Quality service</strong> that is attentive and never rushes you.</li>
            <li><strong>Memorable evenings</strong>, from a quiet dinner for two to a full family table.</li>
          </ul>
          <dl className="stats">
            {stats.map(([n, label]) => (<div key={label}><dt>{label}</dt><dd>{n}</dd></div>))}
          </dl>
          <p className="note">Sample figures. Replace with your own before launch.</p>
        </div>
      </div>
    </section>
  )
}
