const phoneNumber = '919604989589'
const message = 'Hello, I would like to book a consultation.'
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 3.25A12.6 12.6 0 0 0 5.18 22.31L3.5 28.5l6.34-1.66A12.6 12.6 0 1 0 16 3.25Z" />
        <path d="M12.05 9.15c-.35-.78-.72-.8-1.05-.81h-.9c-.31 0-.82.12-1.25.59-.43.46-1.64 1.6-1.64 3.9s1.68 4.52 1.91 4.83c.24.31 3.24 5.19 8 7.06 3.96 1.56 4.77 1.25 5.63 1.17.86-.08 2.77-1.13 3.16-2.22.39-1.1.39-2.03.27-2.22-.12-.2-.43-.31-.9-.55-.47-.23-2.77-1.37-3.2-1.52-.43-.16-.74-.24-1.06.23-.31.47-1.21 1.52-1.48 1.84-.27.31-.55.35-1.02.12-.47-.24-1.98-.73-3.77-2.32-1.39-1.24-2.33-2.77-2.6-3.24-.27-.47-.03-.73.2-.96.21-.21.47-.55.7-.82.24-.27.31-.47.47-.78.16-.31.08-.59-.04-.82-.12-.24-1.02-2.55-1.43-3.48Z" />
      </svg>
    </a>
  )
}
