export default function Lightbox({ src, alt, onClose }) {
  if (!src) return null
  return (
    <div className="lightbox" onClick={onClose}>
      <img src={src} alt={alt || ''} onClick={(e)=>e.stopPropagation()} />
      <button className="lightbox-close" onClick={onClose} aria-label="Close">×</button>
    </div>
  )
}
