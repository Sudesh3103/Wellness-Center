import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Pic from './Pic'

const data = [
  ['Sandeep K.', 'My BP is now under control and I feel more energetic throughout the day.', '🧔', 'p1.jpg'],
  ['Priya M.', 'PCOD symptoms have reduced significantly with the Ayurvedic treatment and diet plan.', '👩', 'p2.jpg'],
  ['Rohan P.', 'I lost 8 kg in 3 months naturally, with proper guidance and support.', '👨', 'p3.jpg'],
  ['Anita S.', 'My joint pain has eased a lot and I can walk comfortably again.', '👵', 'p2.jpg'],
  ['Vijay D.', 'My sugar levels are stable now. The diet guidance made all the difference.', '👨‍🦱', 'p1.jpg'],
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [per, setPer] = useState(3)
  useEffect(() => {
    const f = () => setPer(window.innerWidth < 700 ? 1 : window.innerWidth < 1000 ? 2 : 3)
    f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f)
  }, [])
  const max = data.length - per
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p >= max ? 0 : p + 1)), 4500)
    return () => clearInterval(t)
  }, [max])
  const idx = Math.min(i, max)
  return (
    <section className="testi">
      <h2 className="title small"><i />What Our Patients Say<i /></h2>
      <div className="t-wrap">
        <button className="round" onClick={() => setI(idx <= 0 ? max : idx - 1)} aria-label="Previous"><ChevronLeft size={18} /></button>
        <div className="t-view">
          <div className="t-track" style={{ transform: `translateX(-${idx * (100 / per)}%)` }}>
            {data.map(([n, q, e, img]) => (
              <div className="t-slot" key={n} style={{ flex: `0 0 ${100 / per}%` }}>
                <figure className="quote">
                  <Pic name={img} emoji={e} tone="gold" className="avatar" alt={n} />
                  <div>
                    <div className="stars">{[...Array(5)].map((_, k) => <Star key={k} size={13} fill="currentColor" />)}</div>
                    <blockquote>“{q}”</blockquote>
                    <figcaption>– {n}</figcaption>
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </div>
        <button className="round" onClick={() => setI(idx >= max ? 0 : idx + 1)} aria-label="Next"><ChevronRight size={18} /></button>
      </div>
    </section>
  )
}
