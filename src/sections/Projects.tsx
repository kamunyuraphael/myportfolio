import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Icon from '../components/Icon';
import ProjectArt from '../components/ProjectArt';
import { button, mono, primary, secondary, segment, segmented, wrap } from '../components/ui';
import { projects } from '../data/projects';
import type { Project } from '../types/project';

const filters = ['All work', 'Full stack', 'Data & ML'] as const;

const meta = (p: Project) => [p.label, p.date].filter(Boolean).join(' / ');

const Projects = () => {
    const [filter, setFilter] = useState<(typeof filters)[number]>('All work');
    const [showAll, setShowAll] = useState(false);
    const [active, setActive] = useState<Project | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement | null>(null);

    const matching = projects.filter((p) => filter === 'All work' || p.category === filter);
    const shown = showAll ? matching : matching.filter((p) => p.featured);
    const hidden = matching.length - matching.filter((p) => p.featured).length;

    function open(project: Project, el: HTMLButtonElement) {
        trigger.current = el;
        flushSync(() => setActive(project));
        dialog.current?.showModal();
    }

    return (
        <section id="work" aria-labelledby="work-heading" className={`${wrap} scroll-mt-28 pt-9 pb-16 sm:scroll-mt-20 sm:pt-11 sm:pb-22`}>
            <div className={`${mono} mb-3 text-accent`}>01 / Projects</div>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
                <div>
                    <h2 id="work-heading" className="text-5xl leading-none font-bold tracking-[-.075em] sm:text-6xl">Selected work<span className="text-accent">.</span></h2>
                    <p className="mt-3 text-base text-muted">Dashboards, web applications, and experiments with data.</p>
                </div>
                <div role="group" aria-label="Filter projects" className={segmented}>
                    {filters.map((item) => (
                        <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={segment(filter === item)}>{item}</button>
                    ))}
                </div>
            </div>
            <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>

            <div className="grid gap-5 md:grid-cols-2">
                {shown.map((p) => (
                    <article key={p.title} className="reveal rounded-xl border border-line bg-panel transition-colors hover:border-[#66558d]">
                        <button type="button" onClick={(e) => open(p, e.currentTarget)} aria-haspopup="dialog" aria-label={`Read case study: ${p.title}`} className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl text-left">
                            <div className="w-full"><ProjectArt art={p.art} image={p.image} title={p.title} /></div>
                            <div className="flex w-full items-center justify-between gap-3 p-4 sm:p-5">
                                <div>
                                    <p className={`${mono} text-accent`}>{meta(p)}{!p.live && ' · In progress'}</p>
                                    <h3 className="mt-2 text-xl leading-tight font-bold tracking-[-.045em] sm:text-[1.65rem]">{p.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.impact}</p>
                                </div>
                                <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-line text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper"><Icon /></span>
                            </div>
                        </button>
                    </article>
                ))}
            </div>

            {hidden > 0 && (
                <div className="mt-8 text-center">
                    <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className={`${button} ${secondary}`}>
                        {showAll ? 'Show fewer' : `Show ${hidden} more projects`}
                    </button>
                </div>
            )}

            <dialog
                ref={dialog}
                aria-labelledby="case-title"
                onClose={() => { setActive(null); trigger.current?.focus(); }}
                onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
                className="m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[650px] overflow-y-auto rounded-xl border border-line bg-panel text-ink backdrop:bg-black/75"
            >
                {active && (
                    <div>
                        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-2 sm:px-7">
                            <p className={`${mono} text-accent`}>{meta(active)}</p>
                            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-[#31274e]"><Icon name="close" /></button>
                        </div>
                        <ProjectArt key={active.title} art={active.art} image={active.image} title={active.title} />
                        <div className="space-y-5 p-5 sm:p-7">
                            <h2 id="case-title" className="text-3xl font-bold tracking-[-.06em] sm:text-4xl">{active.title}</h2>
                            <p className="text-base font-semibold">{active.impact}</p>
                            <p className="text-base leading-relaxed text-muted">{active.description}</p>
                            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
                                {active.tags.map((tag) => <li key={tag} className="rounded border border-line px-2.5 py-1 text-sm">{tag}</li>)}
                            </ul>
                            <div className="flex flex-wrap gap-3">
                                {active.live && active.link && <a href={active.link} target="_blank" rel="noreferrer" className={`${button} ${primary}`}>Live demo <Icon size={15} /></a>}
                                {active.github && <a href={active.github} target="_blank" rel="noreferrer" className={`${button} ${secondary}`}>Code <Icon size={15} /></a>}
                            </div>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
};

export default Projects;
