import Icon from './Icon';
import { SOCIALS, wrap } from './ui';

const link = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-accent';

const Footer = () => (
    <footer className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4`}>
        <p className="text-sm font-semibold">© {new Date().getFullYear()} Raphael Kamau Kamunyu</p>
        <div className="flex flex-wrap gap-x-5">
            {([['GitHub', SOCIALS.github], ['LinkedIn', SOCIALS.linkedin], ['Credly', SOCIALS.credly]] as const).map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className={link}>{label} <Icon size={13} /></a>
            ))}
            <a href="#top" className={link}>Back to top ↑</a>
        </div>
    </footer>
);

export default Footer;
