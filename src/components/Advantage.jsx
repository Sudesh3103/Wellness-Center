import { Soup, Sprout, Flower2, Leaf, Heart, Users, CalendarDays, Star } from 'lucide-react'
import Pic from './Pic'
import Reveal from './Reveal'
import { useInView, useCount } from '../hooks'

const pts = [[Soup, 'Root-Cause', 'Treatment'], [Sprout, 'Personalized', 'Care Plan'], [Flower2, 'Diet & Lifestyle', 'Guidance'],
  [Leaf, 'Safe, Natural', '& Holistic'], [Heart, 'Long-Term', 'Wellness']]

function Stat({ Icon, n, suffix, label, run }) {
  const v = useCount(n, run)
  return (
    <div className="stat"><Icon size={42} strokeWidth={1.3} />
      <div><b>{v}{suffix}</b><span>{label}</span></div></div>
  )
}

export default function Advantage() {
  const [ref, seen] = useInView(0.4)
  return (
    <>
      <Reveal>
        <section className="adv">
          <Pic name="yoga.jpg" emoji="🧘‍♀️" tone="gold" className="adv-pic" />
          <div className="adv-body">
            <small>WHY CHOOSE US</small>
            <h2>The Ayurvedic Advantage</h2>
            <div className="adv-pts">
              {pts.map(([Icon, a, b]) => <div key={a}><Icon size={34} strokeWidth={1.3} /><span>{a}<br />{b}</span></div>)}
            </div>
          </div>
        </section>
      </Reveal>
      <div className="stats" ref={ref}>
        <Stat Icon={Users} n={5000} suffix="+" label="Happy Patients" run={seen} />
        <Stat Icon={CalendarDays} n={13} suffix="+" label="Years of Experience" run={seen} />
        <Stat Icon={Leaf} n={100} suffix="%" label="Ayurvedic & Safe Care" run={seen} />
        <Stat Icon={Star} n={4.8} suffix="/5" label="Patient Satisfaction" run={seen} />
      </div>
    </>
  )
}
