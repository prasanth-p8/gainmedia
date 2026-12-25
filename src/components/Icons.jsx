export function Arrow({ className = '' }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" />
      <path d="M13 27 27 13M16 13h11v11" fill="none" strokeWidth="2.6" />
    </svg>
  )
}

export function Play() {
  return (
    <svg className="play" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="26" fill="#0a65fe" />
      <path d="M21 16v20l16-10z" fill="#fff" />
    </svg>
  )
}
