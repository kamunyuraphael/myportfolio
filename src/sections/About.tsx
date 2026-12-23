import avatar from '../assets/avatar.webp';
import Icon from '../components/Icon';
import { SOCIALS, mono, wrap } from '../components/ui';

const facts = [
    ['Education', 'B.Sc. Computer Science · Mount Kenya University'],
    ['Attachment', '11 January – 5 April 2027'],
    ['Graduation', 'Expected July 2027'],
] as const;

const About = () => (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-28 border-y border-line bg-[radial-gradient(ellipse_at_10%_100%,#211739,#10101d_60%)] sm:scroll-mt-16">
        <div className={`reveal ${wrap} grid gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
            <div>
                <div className={`${mono} mb-3 text-accent`}>02 / About me</div>
                <img src={avatar} alt="Illustrated headshot of Raphael Kamau" width="160" height="160" className="mb-6 size-40 rounded-full border-2 border-accent object-cover" />
                <h2 id="about-heading" className="text-4xl leading-[1.04] font-bold tracking-[-.07em] sm:text-6xl">I like making useful things<span className="text-accent">.</span></h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                    I’ve completed my Computer Science coursework at Mount Kenya University and trained in full-stack development with Power Learn Project Africa. I work mainly with TypeScript and the MERN stack, adding Python services for analytics and machine learning. My projects span environmental research, energy monitoring, and business workflows.
                </p>
            </div>
            <div className="self-center rounded-xl border border-line bg-panel px-5 pt-3 pb-2">
                {facts.map(([label, detail]) => (
                    <div key={label} className="border-t border-line py-4 first:border-t-0">
                        <p className={`${mono} text-accent`}>{label}</p>
                        <p className="mt-1 text-base font-semibold">{detail}</p>
                    </div>
                ))}
                <a href={SOCIALS.credly} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">View credentials <Icon size={14} /></a>
            </div>
        </div>
    </section>
);

export default About;
