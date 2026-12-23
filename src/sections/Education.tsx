import { mono, wrap } from '../components/ui';

const education = [
    ['2024 – 2027', 'B.Sc. in Computer Science', 'Mount Kenya University · Thika', 'Coursework complete. Expected graduation July 2027.'],
    ['Jul – Nov 2025', 'Professional Certificate in Full-Stack Software Development', 'Power Learn Project Africa · Remote', ''],
    ['2026 – Present', 'Applied Data Science Lab', 'WorldQuant University · Remote', ''],
    ['In progress', 'IoT & Smart Systems Bootcamp', 'Mount Kenya University', ''],
] as const;

const certificates = [
    ['Data Analytics Essentials', 'Cisco Networking Academy', 'Sep 2026'],
    ['Python Essentials 1 & 2', 'Cisco Networking Academy', 'Sep 2026'],
    ['Cloud Computing 101', 'AWS Educate', '2026'],
    ['Basics of Machine Learning', 'UniAthena', 'Feb 2026'],
    ['Basics of Python', 'UniAthena', 'Feb 2026'],
    ['Basics of AI', 'UniAthena', 'Ongoing'],
] as const;

const Education = () => (
    <section id="education" aria-labelledby="education-heading" className={`reveal ${wrap} scroll-mt-28 pb-14 sm:scroll-mt-16 sm:pb-20`}>
        <div className={`${mono} mb-3 text-accent`}>04 / Background</div>
        <h2 id="education-heading" className="text-4xl font-bold tracking-[-.07em] sm:text-6xl">Education<span className="text-accent">.</span></h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            <ol className="space-y-7 border-l border-line pl-6">
                {education.map(([date, title, place, note]) => (
                    <li key={title} className="relative">
                        <span aria-hidden="true" className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-accent" />
                        <p className={`${mono} text-accent`}>{date}</p>
                        <h3 className="mt-1 text-lg font-bold">{title}</h3>
                        <p className="text-base text-muted">{place}</p>
                        {note && <p className="mt-1 text-sm text-muted">{note}</p>}
                    </li>
                ))}
            </ol>
            <div className="self-start rounded-xl border border-line bg-panel px-5 py-2">
                <h3 className={`${mono} py-3 text-accent`}>Certifications</h3>
                <ul>
                    {certificates.map(([name, issuer, date]) => (
                        <li key={name} className="flex items-start justify-between gap-3 border-t border-line py-3">
                            <span><span className="block text-sm font-semibold">{name}</span><span className="text-sm text-muted">{issuer}</span></span>
                            <span className="shrink-0 font-mono text-xs text-muted">{date}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default Education;
