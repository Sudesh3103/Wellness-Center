import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Treatments from './components/Treatments'
import AboutDoctor from './components/AboutDoctor'
import Advantage from './components/Advantage'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (<><Navbar /><main><Hero /><Treatments /><AboutDoctor /><Advantage /><Testimonials /></main><CTA /><WhatsAppButton /></>)
}
