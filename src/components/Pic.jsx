import { useState } from 'react'

const onlineImages = {
  'slider-meditation.jpg': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
  'slider-therapy.jpg': 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881',
  'slider-yoga.jpg': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b',
  'hero.jpg': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
  'bp.jpg': 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
  'pcos.jpg': 'https://images.unsplash.com/photo-1518611012118-696072aa579a',
  'thyroid.jpg': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d',
  'arthritis.jpg': 'https://images.unsplash.com/photo-1584982751601-97dcc096659c',
  'diabetes.jpg': 'https://images.unsplash.com/photo-1579684385127-1ef15d508118',
  'acidity.jpg': 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528',
  'weight.jpg': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438',
  'doctor.jpg': '',
  'about.jpg': 'https://images.unsplash.com/photo-1540555700478-4be289fbecef',
  'yoga.jpg': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b',
  'p1.jpg': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
  'p2.jpg': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
  'p3.jpg': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
}

// Uses professional Unsplash photography, with the existing themed artwork as fallback.
export default function Pic({ name, emoji, tone = 'green', className = '', alt = '' }) {
  const [ok, setOk] = useState(true)
  const isSliderImage = name.startsWith('slider-')
  const width = isSliderImage ? 1800 : 1200
  const quality = isSliderImage ? 90 : 85
  const src = onlineImages[name] ? `${onlineImages[name]}?auto=format&fit=crop&w=${width}&q=${quality}` : `/images/${name}`
  return (
    <div className={`pic pic-${tone} ${className}`}>
      {ok && <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />}
      {!ok && <span className="pic-emoji" aria-hidden="true">{emoji}</span>}
    </div>
  )
}
