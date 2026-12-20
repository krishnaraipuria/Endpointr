export function Logo({ size = 28, text = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <img src="/logo.png" alt="Endpointr" style={{ height: size }} className="w-auto select-none" draggable={false} />
      {text && <span className="font-semibold tracking-tight text-[1.05em]">Endpointr</span>}
    </span>
  )
}
