const range = (length: number) => Array.from({ length }, (_, i) => i);

const Stars = ({ count, seed, size, className }: { count: number; seed: number; size: number; className: string }) => (
    <g className={className} fill="#bdabfa">
        {/* Drawn twice, one screen apart, so the drift loops without a visible jump. */}
        {[0, 1440].map((offset) =>
            range(count).map((i) => (
                <circle
                    key={`${offset}-${i}`}
                    className={i % 3 === 0 ? 'twinkle' : undefined}
                    style={{ animationDelay: `${-(i % 9) * 0.55}s` }}
                    cx={((i * 279 + seed) % 1440) + offset}
                    cy={(i * 67 + seed) % 320}
                    r={i % 7 === 0 ? size * 1.8 : size}
                    opacity={0.3 + (i % 5) * 0.14}
                />
            )),
        )}
    </g>
);

export default function HeroArt({ paused }: { paused: boolean }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${paused ? 'motion-paused' : ''}`}>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_67%,#30205b_0%,#17122e_33%,#0b0b15_73%)]" />
            <svg viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
                <defs>
                    <linearGradient id="floor" gradientUnits="userSpaceOnUse" x1="0" y1="334" x2="0" y2="560"><stop stopColor="#a18aee" stopOpacity=".17" /><stop offset=".63" stopColor="#a18aee" stopOpacity=".45" /><stop offset="1" stopColor="#a18aee" stopOpacity=".11" /></linearGradient>
                    <linearGradient id="horizon" gradientUnits="userSpaceOnUse" x2="1440"><stop stopColor="#7655c7" stopOpacity="0" /><stop offset=".5" stopColor="#c8adff" stopOpacity=".65" /><stop offset="1" stopColor="#7655c7" stopOpacity="0" /></linearGradient>
                    <linearGradient id="trail"><stop stopColor="#c8adff" stopOpacity="0" /><stop offset="1" stopColor="#f5f3ff" /></linearGradient>
                </defs>
                <g fill="none" stroke="url(#floor)">
                    {range(39).map((i) => <path key={i} d={`M${720 + (i - 19) * 21} 334 L${720 + (i - 19) * 105} 560`} />)}
                </g>
                {/* Horizontal grid lines travel from the horizon towards the viewer. */}
                <g stroke="#a18aee">
                    {range(9).map((i) => <rect key={i} className="floor-line" style={{ animationDelay: `${-i}s` }} x="0" y="334" width="1440" height="1" fill="#a18aee" stroke="none" />)}
                </g>
                <path d="M0 334h1440" stroke="url(#horizon)" />
                <Stars count={46} seed={32} size={0.75} className="drift-slow" />
                <Stars count={20} seed={151} size={1.2} className="drift-fast" />
                <g className="shooting-star"><path d="M180 60l90 34" stroke="url(#trail)" strokeWidth="1.6" strokeLinecap="round" /></g>
                <g fill="none" stroke="#bc9aff" strokeWidth="1.2">
                    <path className="twinkle" d="M294 127v18m-9-9h18" />
                    <path className="twinkle [animation-delay:-1.2s]" d="M1115 164v16m-8-8h16M188 263v12m-6-6h12" />
                    <path className="twinkle [animation-delay:-2.4s]" d="M1228 295v12m-6-6h12M1100 93l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" />
                    <circle className="twinkle [animation-delay:-.6s]" cx="320" cy="299" r="4" />
                </g>
            </svg>
            <div className="absolute inset-x-0 bottom-0 h-26 bg-linear-to-t from-paper to-transparent" />
        </div>
    );
}
