import { useId, useState } from 'react'
import type { ArtName } from '../types/project'
import { mono } from './ui'

const range = (length: number) => Array.from({ length }, (_, i) => i)

export default function ProjectArt({ art, image, title }: { art: ArtName; image: string | null; title: string }) {
  const id = useId()
  const [failed, setFailed] = useState(false)
  const terrain = art === 'terrain' || art === 'regen'
  const signal = art === 'signal'
  const world = art === 'world'
  const bg = terrain ? '#112a2a' : signal ? '#24204a' : world ? '#102b3b' : art === 'ledger' ? '#30233b' : '#362538'
  const ink = terrain ? '#8de5bf' : signal ? '#c6acff' : world ? '#8cdbf1' : '#f2b5db'
  if (image && !failed) return <div className="relative aspect-[2.12] overflow-hidden border-b border-line bg-[#0c101b]">
    <img src={image} alt={`Screenshot of ${title}`} loading="lazy" onError={() => setFailed(true)} className="size-full object-cover brightness-90 transition duration-500 group-hover:scale-[1.035] group-hover:brightness-100" />
  </div>
  return <div className="relative aspect-[2.12] overflow-hidden border-b border-line" style={{ backgroundColor: bg, color: ink }}>
    <svg aria-hidden="true" viewBox="0 0 600 283" preserveAspectRatio="xMidYMid slice" className="size-full transition-transform duration-500 group-hover:scale-[1.035]">
      <defs><pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" opacity=".19" /></pattern><linearGradient id={`${id}-fill`} x2="0" y2="1"><stop stopColor={ink} stopOpacity=".34" /><stop offset="1" stopColor={ink} stopOpacity="0" /></linearGradient><clipPath id={`${id}-clip`}><rect x="196" y="83" width="329" height="144" rx="5" /></clipPath></defs>
      <path d="M0 0h600v283H0z" fill={`url(#${id})`} />
      <path d="M21 46V21h25m508 0h25v25M21 237v25h25m508 0h25v-25" fill="none" stroke="currentColor" opacity=".65" />
      <rect x="65" y="47" width="470" height="193" rx="9" fill="#0c101b" stroke="currentColor" strokeOpacity=".46" />
      <path d="M65 72h470m-351 0v168" fill="none" stroke="currentColor" strokeOpacity=".24" />
      {[80, 92, 104].map(x => <circle key={x} cx={x} cy="60" r="2.5" fill="currentColor" opacity=".56" />)}
      <path d="M82 95h67m-67 37h55m-55 29h37m-37 29h51" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".36" />
      <rect x="75" y="118" width="98" height="27" rx="4" fill="currentColor" opacity=".1" />
      <rect x="196" y="83" width="329" height="144" rx="5" fill={bg} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d="M196 83h329v144H196z" fill={`url(#${id})`} />
      {terrain ? <g fill="none" stroke="currentColor">
        {range(22).map(i => <path key={i} opacity={.55 + i * .017} d={`M${-45 + i * 22} -20 C ${136 + i * 10} 39 ${86 + i * 13} 161 ${240 + i * 11} 159 S ${405 + i * 12} ${155 + i * 4} ${419 + i * 16} 340`} />)}
        <circle cx="344" cy="168" r="24" strokeDasharray="3 4" /><circle cx="344" cy="168" r="7" fill="currentColor" /><path d="M344 128v80m-40-40h80" opacity=".7" />
      </g> : signal ? <g fill="none" stroke="currentColor">
        <path d="M195 186l30-11 33 11 28-40 26 13 23-27 20 16 28-48 24 19 25-9 24 21 27-33 40 16v114H195Z" fill={`url(#${id}-fill)`} stroke="none" />
        <path d="M195 186l30-11 33 11 28-40 26 13 23-27 20 16 28-48 24 19 25-9 24 21 27-33 40 16" strokeWidth="2.5" />
        {range(5).map(i => <path key={i} opacity={.24 + i * .14} strokeWidth={i === 4 ? 3 : 1.2} d={`M0 ${225 - i * 14} Q65 ${265 - i * 17} 107 ${204 - i * 9} T202 ${195 - i * 13} T301 ${128 - i * 12} T399 ${175 - i * 11} T505 ${81 - i * 8} T610 ${71 - i * 10}`} />)}
        <path d="M403 0v316" strokeDasharray="4 5" opacity=".6" /><circle cx="403" cy="128" r="7" fill={ink} />
      </g> : world ? <g fill="none" stroke="currentColor" transform="translate(350 156)">
        <circle r="116" />{[26, 54, 83].map(r => <ellipse key={r} rx={r} ry="116" />)}{[-71, -36, 0, 36, 71].map(y => <ellipse key={y} cy={y} rx={Math.sqrt(116 ** 2 - y ** 2)} ry="14" />)}
        <circle cx="53" cy="-56" r="6" fill={ink} /><circle cx="-38" cy="35" r="6" fill={ink} />
      </g> : <g fill={bg} stroke="currentColor" strokeWidth="1.4">
        {range(3).map(i => <g key={i} transform={`translate(${146 + i * 72} ${135 - i * 27})`}><rect width="205" height="106" /><path d="M20 23h26m-26 24h165m-165 16h124m-124 16h143" /><circle cx="177" cy="23" r="5" fill={ink} /></g>)}
      </g>}
      </g>
    </svg>
    <span className={`${mono} pointer-events-none absolute right-4 bottom-3 rounded border border-current px-2 py-1`} style={{ backgroundColor: bg }}>RK / {art.toUpperCase()}</span>
  </div>
}
