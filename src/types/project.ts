export type ArtName = 'terrain' | 'signal' | 'world' | 'ledger' | 'fleet' | 'regen';

export interface Project {
    category: 'Full stack' | 'Data & ML';
    label: string;
    date: string;
    art: ArtName;
    featured: boolean;
    title: string;
    description: string;
    impact: string;
    tags: string[];
    link: string | null;
    live: boolean;
    github: string | null;
    image: string | null;
}
