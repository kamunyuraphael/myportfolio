import type { Project } from '../types/project';

export const projects: Project[] = [
    {
        category: 'Data & ML', label: 'GEOSPATIAL ANALYTICS', date: '2026', art: 'terrain', featured: true,
        title: "Olkaria Gas Dashboard",
        description: "A research dashboard for the Olkaria Geothermal Field that turns notebook-based gas analysis into interactive charts and dispersion views, with long analyses running as background jobs.",
        impact: "Makes gas concentration research readable for researchers and policy makers.",
        tags: ["React", "TypeScript", "Express", "FastAPI", "MongoDB", "BullMQ"],
        link: null,
        live: true,
        github: "https://github.com/kamunyuraphael/olkaria-dashboard",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/v1798023409/olkaria_landing_a04ieq.png"
    },
    {
        category: 'Data & ML', label: 'ENERGY INTELLIGENCE', date: '2026', art: 'signal', featured: true,
        title: "Smart Energy Monitoring and Prediction System (SEMP)",
        description: "SEMP is a home energy monitoring platform: forecast energy demand, track usage, and visualize consumption patterns to reduce waste. Contact me for login details.",
        impact: "Forecasts household energy demand to help cut waste before it happens.",
        tags: ["React", "TypeScript", "Node.js", "Python", "MongoDB"],
        link: "https://semp-nu.vercel.app/login",
        live: true,
        github: "https://github.com/kamunyuraphael/SEMP",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/dashboard_tmvsw1.png"
    },
    {
        category: 'Full stack', label: 'WORKFLOW AUTOMATION', date: '2026', art: 'ledger', featured: true,
        title: "LedgerBridge",
        description: "A personal project: branches select suppliers and head office reviews and approves their order requests.",
        impact: "Replaces emailed spreadsheets and manual re-entry with one approval flow.",
        tags: ["React", "TypeScript", "Express", "MongoDB"],
        link: null,
        live: false,
        github: null,
        image: null
    },
    {
        category: 'Data & ML', label: 'CONSERVATION & ML', date: '2026', art: 'world', featured: true,
        title: "WorldSphere",
        description: "A group coursework project: a biodiversity atlas with live GBIF data, interactive maps, user accounts, AI assistants and a demonstration conservation-risk model.",
        impact: "Brings live biodiversity data and conservation insight into one place.",
        tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Scikit-Learn"],
        link: "https://worldsphere.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/worldsphere",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/v1798023411/worldsphere_hero_pz6j9b.png"
    },
    {
        category: 'Full stack', label: 'FLEET & BOOKINGS', date: '2026', art: 'fleet', featured: true,
        title: 'VistaRent',
        description: "A car rental marketing web application that allows users to browse available vehicles, make reservations, and manage their bookings.",
        impact: "Streamlines the car rental process by providing a user-friendly platform for vehicle selection and booking management.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Express", "Node.js", "MongoDB"],
        link: "https://vista-rent.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/vista_rent",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/v1789735676/vistarent_itb5jb.png"
    },
    {
        category: 'Full stack', label: 'GEOLOCATION & CLIMATE', date: '2025–26', art: 'regen', featured: true,
        title: "RegenMapper",
        description: "An interactive geospatial tool for tracking reforestation efforts, built with mapping libraries to visualize planting progress and environmental impact.",
        impact: "Turns scattered planting logs into a live map of land under active regeneration.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Render", "Leaflet.JS"],
        link: "https://regen-mapper.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/RegenMapper",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/v1789300979/RegenMapper_vo3wkd.png"
    },
    {
        category: 'Full stack', label: 'TRAVEL PLANNING', date: '', art: 'terrain', featured: false,
        title: 'Safiri',
        description: "A travelling assistant website that helps users discover new destinations, plan trips, and find attractions.",
        impact: "Simplifies the travel planning process by providing a centralized platform for destination discovery and trip organization.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Express", "Node.js", "MongoDB"],
        link: "https://app-puce-pi-90.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/Safiri",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/safiri_t3nlgh.png"
    },
    { 
        category: 'Full stack', label: 'VIRTUAL SHOWROOM', date: '', art: 'fleet', featured: false,
        title: "CarShowroom",
        description: "A web app that pairs an interactive virtual vehicle showroom with automotive heritage timelines, a head-to-head spec comparison engine.",
        impact: "Lets car enthusiasts explore vehicles, compare specs, and learn about automotive history in one place.",
        tags: ["React", "TypeScript", "Bootstrap","Express", "Node.js", "MongoDB"],
        link: "https://carshowroom-ochre.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/carshowroom",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/carshowroom_vj9lov.png"
    },
    {
        category: 'Full stack', label: 'CULTURE & LEARNING', date: '', art: 'world', featured: false,
        title: "CultureQuest",
        description: "A platform for exploring and sharing cultural experiences and stories.",
        impact: "Connects people with diverse cultural backgrounds through immersive storytelling.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Express", "Node.js", "MongoDB"],
        link: "",
        live: false,
        github: "https://github.com/kamunyuraphael/CultureQuest",
        image: "https://res.cloudinary.com/iprdnhzp/image/upload/culture-quest_xrc1l4.jpg"
    },
    {
        category: 'Full stack', label: 'COMPONENT LIBRARY', date: '', art: 'ledger', featured: false,
        title: "UIForge",
        description: "A developer-focused component library platform built with TypeScript to ensure strict type safety. Includes RESTful APIs and secure JWT authentication for user-contributed UI elements.",
        impact: "Gives dev teams a shared, type-safe component library instead of copy-pasted UI code.",
        tags: ["Node.js", "React", "TypeScript", "Express"],
        link: "https://ui-forge-pihg.vercel.app/",
        live: true,
        github: "https://github.com/kamunyuraphael/ui-forge",
        image: "https://res.cloudinary.com/duuwn3dzm/image/upload/ui-forge_qyvemj.png"
    }
];
