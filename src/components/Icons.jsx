const base = { width: 32, height: 32, viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const ServiceIcon = ({ name }) => {
  switch (name) {
    case 'setup': // jihozlar / espresso mashina
      return (<svg {...base}><rect x="5" y="6" width="22" height="9" rx="2"/><path d="M9 15v8M23 15v8M7 23h18M13 15v4h6v-4"/><path d="M16 26v2"/></svg>)
    case 'menu': // menyu
      return (<svg {...base}><path d="M7 4h14a3 3 0 0 1 3 3v21H10a3 3 0 0 1-3-3z"/><path d="M12 10h8M12 15h8M12 20h5"/><path d="M24 9h2a1 1 0 0 1 1 1v18"/></svg>)
    case 'quality': // sifat belgisi
      return (<svg {...base}><circle cx="16" cy="13" r="8"/><path d="m12.5 13 2.5 2.5 4.5-5"/><path d="m11 20-2 8 7-3 7 3-2-8"/></svg>)
    case 'consulting': // o'sish grafigi
      return (<svg {...base}><path d="M4 26h24M7 22l6-7 5 4 8-11"/><path d="M20 8h6v6"/></svg>)
    default: return null
  }
}

export const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>
  </svg>
)

export const TelegramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 4 3 11l5.5 2L10 19l3-3.5L18 20z"/><path d="m8.5 13 9-6.5"/>
  </svg>
)

export const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
)
