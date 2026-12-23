import { useState } from 'react';
import { mono, segment, segmented, wrap } from '../components/ui';
import { toolkit } from '../data/skillsData';

type Group = keyof typeof toolkit;

const Skills = () => {
    const [group, setGroup] = useState<Group>('Frontend');
    return (
        <section id="stack" aria-labelledby="stack-heading" className={`reveal ${wrap} scroll-mt-28 py-14 sm:scroll-mt-16 sm:py-20`}>
            <div className={`${mono} mb-3 text-accent`}>03 / Toolkit</div>
            <h2 id="stack-heading" className="text-4xl font-bold tracking-[-.07em] sm:text-6xl">What I build with<span className="text-accent">.</span></h2>
            <div role="group" aria-label="Filter technologies" className={`mt-7 w-fit ${segmented}`}>
                {(Object.keys(toolkit) as Group[]).map((g) => (
                    <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className={segment(g === group)}>{g}</button>
                ))}
            </div>
            <ul aria-label={`${group} technologies`} className="mt-4 grid gap-3 min-[450px]:grid-cols-2 md:grid-cols-3">
                {toolkit[group].map((tool, i) => (
                    <li key={tool} className="flex items-center gap-3 rounded-lg border border-line bg-panel p-4 text-base font-semibold">
                        <span aria-hidden="true" className="font-mono text-sm text-accent">0{i + 1}</span>{tool}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Skills;
