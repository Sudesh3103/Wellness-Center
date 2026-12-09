import { CalendarCheck, Phone, ArrowRight } from 'lucide-react'
export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="cta-l"><h2>Book Your Consultation Today</h2>
        <p>Take the first step towards a healthier,<br />fitter and more energetic life.</p></div>
      <div className="cta-m">
        <span className="ring"><Phone size={28} fill="currentColor" /></span>
        <div><small>Call Us Now</small><a href="tel:9604989589">9604989589</a><a href="tel:9766878319">9766878319</a></div>
      </div>
      <a href="tel:9604989589" className="btn btn-cream"><CalendarCheck size={18} /> Book Appointment <ArrowRight size={16} /></a>
    </section>
  )
}
