// Small line icons drawn in a soft gold circle.
const P = {
  cal: <><rect x="15" y="17" width="22" height="20" rx="3"/><path d="M15 23h22M20 14v5M32 14v5"/></>,
  trophy: <path d="M19 15h14v7a7 7 0 0 1-14 0zM19 18h-4a4 4 0 0 0 4 5M33 18h4a4 4 0 0 1-4 5M26 29v5M21 37h10"/>,
  bulb: <path d="M21 29a8 8 0 1 1 10 0v4H21zM22 37h8"/>,
  stall: <path d="M15 22l3-7h16l3 7zM15 22a3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0 3.5 3.5 0 0 0 7 0M17 25v12h18V25"/>,
  pin: <><path d="M26 39s10-9 10-17a10 10 0 0 0-20 0c0 8 10 17 10 17z"/><circle cx="26" cy="22" r="3.5"/></>,
  bin: <path d="M17 20h18l-2 16H19zM15 20h22M22 16h8"/>,
  drop: <path d="M26 13c7 9 10 14 10 19a10 10 0 0 1-20 0c0-5 3-10 10-19z"/>,
  loop: <path d="M16 22a11 11 0 0 1 19-4l2-5v8h-8l4-2a7 7 0 0 0-13 3M36 30a11 11 0 0 1-19 4l-2 5v-8h8l-4 2a7 7 0 0 0 13-3"/>,
  air: <path d="M14 30l24-10-4 6 6 4-2 2-8-2-6 6h-3l3-7-8-1z"/>,
  rail: <><rect x="17" y="13" width="18" height="20" rx="4"/><path d="M17 25h18M21 37l-3 4M31 37l3 4"/></>,
  road: <path d="M20 40l4-28M32 40l-4-28M26 16v3M26 24v3M26 32v3"/>,
  pass: <><rect x="14" y="17" width="24" height="18" rx="3"/><path d="M19 23h8M19 28h12"/></>,
  eye: <><path d="M12 26s5-8 14-8 14 8 14 8-5 8-14 8-14-8-14-8z"/><circle cx="26" cy="26" r="3.5"/></>,
  seat: <><circle cx="26" cy="26" r="9"/><path d="M26 13v4M26 35v4M13 26h4M35 26h4"/></>,
}

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 52 52" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="26" cy="26" r="25" fill="#fdf0d0" stroke="none" />
      <g stroke="#a3171c">{P[name]}</g>
    </svg>
  )
}

/* large outline marks used on the pillar cards */
export const PillarArt = {
  leaf: <path d="M50 150c0-60 45-90 100-90 0 60-35 100-100 90zM50 150l55-50" stroke="#fff" strokeWidth="10" fill="none"/>,
  drop: <path d="M100 30c35 45 50 70 50 95a50 50 0 0 1-100 0c0-25 15-50 50-95z" stroke="#fff" strokeWidth="10" fill="none"/>,
  loop: <path d="M50 90a55 55 0 0 1 95-20l10-25v40h-40l20-10a35 35 0 0 0-65 15M150 110a55 55 0 0 1-95 20l-10 25v-40h40l-20 10a35 35 0 0 0 65-15" stroke="#fff" strokeWidth="10" fill="none"/>,
}
