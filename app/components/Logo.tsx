/** The Good PDX rose. Colour comes from `className`: text-* sets the petals, and the G is cut out in `cutout`. */
export default function Logo({ className = '', cutout = '#fff' }: { className?: string; cutout?: string }) {
  return (
    <svg viewBox="70 60 372 372" aria-hidden="true" className={`shrink-0 ${className}`}>
      <g fill="currentColor">
        <circle cx="256" cy="164" r="88" />
        <circle cx="343.5" cy="227.6" r="88" />
        <circle cx="310.1" cy="330.4" r="88" />
        <circle cx="201.9" cy="330.4" r="88" />
        <circle cx="168.5" cy="227.6" r="88" />
      </g>
      <path
        d="M318.2 193.8A88 88 0 1 0 344 256H262"
        fill="none"
        stroke={cutout}
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
