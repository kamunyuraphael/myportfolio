import { useEffect, useState } from 'react';
import profileImg from '../assets/images/my_image.jpg';
import Icon from './Icon';
import { wrap } from './ui';

const NAV = [['Work', '#work'], ['About', '#about'], ['Toolbox', '#stack'], ['Education', '#education']] as const;

const Navbar = () => {
    const [active, setActive] = useState('');

    useEffect(() => {
        // A section is "current" while it crosses a thin band just above mid-screen.
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { target, isIntersecting } of entries) {
                    const href = `#${target.id}`;
                    if (isIntersecting) setActive(href);
                    else setActive((current) => (current === href ? '' : current));
                }
            },
            { rootMargin: '-40% 0px -59% 0px' },
        );
        NAV.forEach(([, href]) => {
            const section = document.querySelector(href);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <header className="sticky top-0 z-20 border-b border-line bg-[#0e0d19]/90 backdrop-blur">
            <div className={`${wrap} flex min-h-[70px] flex-wrap items-center justify-between gap-x-3`}>
                <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 font-mono text-sm font-medium">
                    <img src={profileImg} alt="" width="34" height="34" className="size-[34px] rounded-full border border-[#514276] object-cover" />
                    <span>raphael<span className="text-accent">.dev</span></span>
                </a>
                <nav aria-label="Main navigation" className="order-3 flex w-full items-center justify-between sm:order-none sm:w-auto sm:gap-6 md:gap-8">
                    {NAV.map(([title, href]) => (
                        <a key={href} href={href} aria-current={active === href ? 'location' : undefined} className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold text-muted hover:text-accent aria-[current]:border-accent aria-[current]:text-ink">{title}</a>
                    ))}
                </nav>
                <a href="#contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-3 text-sm font-semibold hover:border-accent sm:px-4">
                    Let’s talk <Icon size={15} />
                </a>
            </div>
            <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
        </header>
    );
};

export default Navbar;
