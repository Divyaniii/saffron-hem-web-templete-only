import { Star } from 'lucide-react'

// Sample text only. Replace with real reviews you have permission to quote.
const reviews = [
  ['Guest name one', 5, 'Came for a coffee and stayed through lunch. The bruschetta and the flat white are now a habit.'],
  ['Guest name two', 5, 'We booked for an anniversary. The room was warm, the salmon was perfect and nobody hurried us.'],
  ['Guest name three', 4, 'Lovely wood-fired pizza and a brownie worth saving room for. Weekends get busy, so book ahead.'],
]

export default function Reviews() {
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <header className="heading">
          <h2 id="reviews-title">From our guests</h2>
          <p className="note">Sample reviews showing the layout. Replace with real guest feedback before launch.</p>
        </header>
        <div className="reviews__grid">
          {reviews.map(([name, rating, text]) => (
            <figure className="review" key={name}>
              <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} fill={n <= rating ? 'currentColor' : 'none'} />)}
              </div>
              <blockquote>{text}</blockquote>
              <figcaption>{name}<span>Sample review</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
