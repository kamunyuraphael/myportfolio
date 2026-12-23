import { useState } from 'react';
import HeroArt from '../components/HeroArt';
import Icon from '../components/Icon';
import { SOCIALS, button, mono, primary, secondary, wrap } from '../components/ui';

const Hero = () => {
    const [paused, setPaused] = useState(false);
    return (
        <section aria-labelledby="intro" className="relative isolate">
            <HeroArt paused={paused} />
            <div className={`${wrap} pt-12 sm:pt-14`}>
                <div className="flex flex-col items-center text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#494064] bg-[#181427] px-3 py-1.5 font-mono text-sm text-[#ddd1ff]">
                        <span aria-hidden="true" className="size-2 rounded-full bg-mint shadow-[0_0_11px_#aaf1d4a0]" /> Open to opportunities
                    </div>
                    <p className="mb-3 font-mono text-sm font-medium tracking-[.06em] text-accent"><span aria-hidden="true">&gt; </span>Hello, I’m Raphael Kamau</p>
                    <h1 id="intro" className="text-[clamp(2.7rem,8vw,5.9rem)] leading-[.97] font-bold tracking-[-.078em]">
                        Software solutions for<br />
                        <span className="bg-linear-to-r from-[#a69bff] via-[#c8a5ff] to-[#f4b7e9] bg-clip-text text-transparent">real world problems.</span>
                    </h1>
                    <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-[#dfd8f0] sm:text-lg">
                        Full-stack developer in Kenya. I turn complex data and everyday workflows into useful web applications.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <a href="#work" className={`${button} ${primary}`}>Explore my work <Icon name="down" size={16} /></a>
                        <a href="/my_resume.pdf" download="Raphael_Kamau_CV.pdf" className={`${button} ${secondary}`}>Download CV <Icon name="down" size={16} /></a>
                        <a href={SOCIALS.github} target="_blank" rel="noreferrer" className={`${button} ${secondary}`}>GitHub <Icon size={15} /></a>
                    </div>
                </div>
                <div className={`${mono} mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-4 text-muted sm:mt-10`}>
                    <span className="inline-flex items-center gap-2"><Icon name="pin" size={15} /> Based in Kenya</span>
                    <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="min-h-11 cursor-pointer uppercase tracking-[0.12em] text-accent hover:text-ink motion-reduce:hidden">
                        [ {paused ? 'Play' : 'Pause'} motion ]
                    </button>
                    <span>React / TypeScript / Python</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
