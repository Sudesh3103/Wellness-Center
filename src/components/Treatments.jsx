import { ArrowRight } from 'lucide-react'
import Pic from './Pic'
import Reveal from './Reveal'

const top = [
  ['Blood Pressure (B.P.)', 'Natural management for healthy BP levels', '🩺', 'bp.jpg', 'blue'],
  ['PCOD / PCOS', 'Hormonal balance and better reproductive health', '🌸', 'pcos.jpg', 'rose'],
  ['Thyroid', 'Support for healthy thyroid function', '🦋', 'thyroid.jpg', 'red'],
  ['Arthritis', 'Relief from joint pain, stiffness and inflammation', '🦴', 'arthritis.jpg', 'blue'],
]
const bottom = [
  ['Diabetes (Sugar)', 'Ayurvedic support for healthy sugar levels', '🩸', 'diabetes.jpg', 'blue'],
  ['Acidity / Piles', 'Relief from digestive discomfort and related issues', '🔥', 'acidity.jpg', 'red'],
  ['Weight Management', 'Natural and sustainable weight loss & fitness programs', '📏', 'weight.jpg', 'gold'],
]

const Card = ([t, d, e, img, tone], row) => (
  <a href="#contact" key={t} className={`t-card ${row}`}>
    <Pic name={img} emoji={e} tone={tone} className="t-pic" alt={t} />
    <div className="t-body">
      <h3>{t}</h3><p>{d}</p>
      <span className="go"><ArrowRight size={16} /></span>
    </div>
  </a>
)

export default function Treatments() {
  return (
    <section className="treat" id="treatments">
      <Reveal>
        <h2 className="title"><i />Our Treatments<i /></h2>
        <p className="sub">Comprehensive Ayurvedic solutions for common and lifestyle health concerns</p>
      </Reveal>
      <div className="t-grid top">{top.map((c, k) => <Reveal key={c[0]} delay={k * 90}>{Card(c, 'v')}</Reveal>)}</div>
      <div className="t-grid bottom">{bottom.map((c, k) => <Reveal key={c[0]} delay={k * 90}>{Card(c, 'v')}</Reveal>)}</div>
    </section>
  )
}
