import { Award, CheckCircle2 } from 'lucide-react'
import Pic from './Pic'
import Reveal from './Reveal'

const skills = ['BP Management', 'PCOD / PCOS Care', 'Thyroid Support', 'Diabetes Management',
  'Arthritis & Joint Care', 'Acidity / Piles', 'Weight Management', 'Lifestyle & Diet Guidance']

export default function AboutDoctor() {
  return (
    <section className="about" id="about">
      <Reveal delay={150} className="about-r">
        <div id="doctor" className="doc">
          <Pic name="doctor.jpg" emoji="👨‍⚕️" tone="blue" className="doc-pic" alt="Dr. Amar Patil" />
          <div>
            <h2>Meet Our Doctor</h2>
            <h3> Amar Patil</h3>
            {/* <span className="chip">B.A.M.S. (Ayurveda)</span> */}
            <p className="role">Ayurvedic Consultant & Lifestyle Wellness Expert</p>
            <span className="chip exp"><Award size={20} /> 13+ Years of Experience</span>
            <h4>Specializes In:</h4>
            <ul>{skills.map((s) => <li key={s}><CheckCircle2 size={16} />{s}</li>)}</ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
