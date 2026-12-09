import { useEffect, useState } from 'react'
import { CalendarCheck, Play, ChevronLeft, ChevronRight, Leaf, Flower2, Dumbbell, Sprout } from 'lucide-react'
import Pic from './Pic'

const slides = [
  { kicker: 'Ayurvedic Healthcare', a: 'Holistic Healing', b: 'for a ', i: 'Healthier, Fitter You',
    text: 'Personalized Ayurvedic treatments and lifestyle programs for long-term health, disease management and overall wellness.', emoji: '🌿', img: 'slider-meditation.jpg' },
  { kicker: 'Root-Cause Treatment', a: 'Balance Your Body,', b: 'Restore Your ', i: 'Natural Energy',
    text: 'Authentic therapies, herbal medicines and diet guidance designed around your unique body constitution.', emoji: '🪔', img: 'slider-therapy.jpg' },
  { kicker: 'Fitness & Weight Care', a: 'Lose Weight', b: 'the ', i: 'Natural Way',
    text: 'Sustainable weight and fitness programs with yoga, diet plans and Ayurvedic support, no crash diets.', emoji: '🧘', img: 'slider-yoga.jpg' },
]
const strip = [
  [Leaf, 'Authentic', 'Ayurvedic Care'], [Flower2, 'Natural &', 'Safe Treatment'],
  [Dumbbell, 'Fitness &', 'Weight Management'], [Sprout, 'Long-Term', 'Wellness & Prevention'],
]

export default function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5500)
    return () => clearInterval(t)
  }, [paused])
  const go = (d) => setI((p) => (p + d + slides.length) % slides.length)

  return (
    <>
      <section className="hero" id="top" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {[...Array(7)].map((_, k) => <span key={k} className={`leaf-float lf${k}`}>🍃</span>)}
        <div className="hero-inner">
          {slides.map((s, k) => (
            <div key={k} className={`hero-slide ${k === i ? 'on' : ''}`} aria-hidden={k !== i}>
              <div className="hero-text">
                <div className="kicker"><span />{s.kicker}<span /></div>
                <h1>{s.a}<br />{s.b}<em>{s.i}</em></h1>
                <p>{s.text}</p>
                <div className="hero-btns">
                  <a href="#contact" className="btn btn-solid"><CalendarCheck size={18} /> Book Appointment</a>
                  <a href="#about" className="btn btn-ghost"><Play size={16} /> Know Our Approach</a>
                </div>
              </div>
              <div className="hero-art"><Pic name={s.img} emoji={s.emoji} tone="gold" className="hero-pic" alt="" /></div>
            </div>
          ))}
        </div>
        <button className="arrow a-left" onClick={() => go(-1)} aria-label="Previous"><ChevronLeft /></button>
        <button className="arrow a-right" onClick={() => go(1)} aria-label="Next"><ChevronRight /></button>
        <div className="dots">
          {slides.map((_, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />)}
        </div>
      </section>
      <div className="strip">
        {strip.map(([Icon, a, b]) => (
          <div key={b} className="strip-item"><Icon size={38} strokeWidth={1.3} /><span>{a}<br />{b}</span></div>
        ))}
      </div>
    </>
  )
}
