export default function Icon({ name = 'diagonal', size = 18 }: { name?: 'diagonal' | 'down' | 'close' | 'pin' | 'copy'; size?: number }) {
  const paths = { diagonal: 'M5 19 19 5M8 5h11v11', down: 'M12 4v15m-6-6 6 6 6-6', close: 'm6 6 12 12M18 6 6 18', pin: 'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z M12 10h.01', copy: 'M8 8h12v12H8zM4 16V4h12' }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
