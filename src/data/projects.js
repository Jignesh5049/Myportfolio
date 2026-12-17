import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import f3 from "../assets/f3.png";
import f4 from "../assets/f4.png";
import fa1 from "../assets/fa1.png";
import fa2 from "../assets/fa2.png";
import fa3 from "../assets/fa3.png";
import hcPic1 from "../assets/hc-pic1.PNG";
import hcPic2 from "../assets/hc-pic2.PNG";
import hcPic3 from "../assets/hc-pic3.PNG";
import km1 from "../assets/km1.png";
import km2 from "../assets/km2.png";
import km3 from "../assets/km3.png";
import km4 from "../assets/km4.png";
import sm1 from "../assets/sm1.png";
import sm2 from "../assets/sm2.png";
import sm3 from "../assets/sm3.png";
import vrh1 from "../assets/vrh-1.png";
import vrh2 from "../assets/vrh-2.png";
import vrh3 from "../assets/vrh-3.png";
import vrh4 from "../assets/vrh-4.png";
import vrh5 from "../assets/vrh-5.png";
import biznest1 from "../assets/b.png";
import biznest2 from "../assets/b1.png";
import biznest3 from "../assets/b2.png";

export const PROJECT_IMAGES = {
    fa: [fa1, fa2, fa3],
    f: [f1, f2, f3, f4],
    hc: [hcPic1, hcPic2, hcPic3],
    km: [km1, km2, km3, km4],
    sm: [sm1, sm2, sm3],
    vrh: [vrh1, vrh2, vrh3, vrh4, vrh5],
    biznest: [biznest1, biznest2, biznest3],
};

export const PROJECT_CATEGORIES = [
    "All",
    "Web Development",
    "UI/UX",
    "Mobile Apps",
    "Data & Analytics",
    "AI & Automation",
];

export const PROJECTS = [
    {
        "id": 101,
        "slug": "bookmyzone",
        "title": "BookMyZone",
        "category": "Web Development",
        "role": "In-house product · The Velnix",
        "shortDesc": "Staff dashboard for gaming cafés, pool halls, arcades and sports venues to manage bookings and the floor in one place.",
        "tech": [
            "Web dashboard",
            "Bookings",
            "Venue operations"
        ],
        "highlights": [
            "See which stations are free, held, occupied or under maintenance.",
            "Manage staff bookings, walk-ins and sessions with venue-specific rules.",
            "Configure prices, track receipts and loyalty activity, and give staff access appropriate to their roles."
        ],
        "timeline": "2026",
        "coverMark": "BMZ",
        "coverDetail": "Bookings · floor · billing",
        "liveUrl": "https://www.bookmyzone.in/",
        "caseStudyUrl": "https://www.thevelnix.com/products/bookmyzone"
    },
    {
        "id": 102,
        "slug": "supporters-marketplace",
        "title": "Supporters",
        "category": "Mobile Apps",
        "role": "The Velnix team project · In development",
        "shortDesc": "A web and mobile platform for discovering businesses, browsing their products and services, and contacting sellers.",
        "tech": [
            "Next.js",
            "React Native",
            "Expo",
            "Fastify",
            "PostgreSQL"
        ],
        "highlights": [
            "Business profiles showcase products and services and let sellers share updates.",
            "Buyers can search for businesses, follow them and get in touch through enquiries or messages.",
            "Web and mobile clients share a backend so listings and activity stay connected."
        ],
        "timeline": "2026",
        "coverMark": "SUP",
        "coverDetail": "Discovery · listings · messaging",
        "githubUrl": "https://github.com/Jignesh5049/supporters",
        "caseStudyUrl": "https://www.thevelnix.com/work/business-discovery-networking-platform"
    },
    {
        "id": 103,
        "slug": "restaurant-voice-ordering",
        "title": "AI Restaurant Ordering",
        "category": "AI & Automation",
        "role": "Client project · The Velnix",
        "shortDesc": "A phone ordering assistant that checks the menu, captures requests and passes orders to the restaurant team.",
        "tech": [
            "Next.js",
            "NestJS",
            "ElevenLabs",
            "Socket.IO"
        ],
        "highlights": [
            "The voice assistant captures item choices and changes during the call.",
            "Staff use a live kitchen board to update preparation, ready and completion status.",
            "The platform also covers menu availability, customer records, loyalty points and sales reports."
        ],
        "timeline": "2026",
        "coverMark": "VOX",
        "coverDetail": "Voice · menu · kitchen",
        "githubUrl": "https://github.com/Jignesh5049/Voice-agent",
        "caseStudyUrl": "https://www.thevelnix.com/work/ai-restaurant-ordering-platform"
    },
    {
        "id": 104,
        "slug": "the-velnix-website",
        "title": "The Velnix Website",
        "category": "Web Development",
        "role": "Founder · Studio website",
        "shortDesc": "The studio’s public website, bringing its services, client case studies, in-house products and project enquiries together.",
        "tech": [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS"
        ],
        "highlights": [
            "Organizes the studio’s capabilities around what it can build for clients.",
            "Separates completed client work, work in development and first-party products.",
            "Gives prospects a way to explore case studies and start a project enquiry."
        ],
        "timeline": "2026",
        "coverMark": "VX",
        "coverDetail": "Studio · work · products",
        "githubUrl": "https://github.com/Jignesh5049/The-Velnix",
        "liveUrl": "https://www.thevelnix.com/"
    },
    {
        "id": 105,
        "slug": "chronocart",
        "title": "ChronoCart",
        "category": "Web Development",
        "role": "E-commerce frontend",
        "shortDesc": "A luxury watch storefront concept with product discovery, wishlists and a shopping cart.",
        "tech": [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Zustand",
            "Framer Motion"
        ],
        "highlights": [
            "Built responsive catalogue and product-detail screens.",
            "Used local state to keep wishlist and cart interactions consistent.",
            "Designed and animated the storefront around product imagery. No live payments are claimed."
        ],
        "timeline": "2026",
        "coverMark": "CC",
        "coverDetail": "Catalogue · wishlist · cart",
        "githubUrl": "https://github.com/Jignesh5049/Chronocart"
    },
    {
        "id": 106,
        "slug": "photography-portfolio",
        "title": "Photography Portfolio",
        "category": "Web Development",
        "role": "Personal project",
        "shortDesc": "A responsive photo and video portfolio that gives work in different aspect ratios room to breathe.",
        "tech": [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "GSAP"
        ],
        "highlights": [
            "Presents portrait and landscape media in a responsive gallery.",
            "Uses indexed media dimensions to reserve space before assets load.",
            "Adds gallery transitions while keeping the photos and videos the focus."
        ],
        "timeline": "2026",
        "coverMark": "35",
        "coverDetail": "Photography · video · gallery",
        "githubUrl": "https://github.com/Jignesh5049/Photography"
    },
    {
        "id": 107,
        "slug": "travel-ai",
        "title": "Travel AI",
        "category": "AI & Automation",
        "role": "Full-stack project",
        "shortDesc": "A trip planner that suggests destinations and itineraries based on mood, budget and available time.",
        "tech": [
            "Next.js",
            "Express",
            "FastAPI",
            "MongoDB"
        ],
        "highlights": [
            "Collects traveller preferences and turns them into itinerary suggestions.",
            "Separates the web interface, API and recommendation service.",
            "Supports saving, sharing and exporting plans; weather context depends on configuration."
        ],
        "timeline": "2026",
        "coverMark": "TR",
        "coverDetail": "Mood · budget · itinerary",
        "githubUrl": "https://github.com/Jignesh5049/travel-AI"
    },
    {
        "id": 108,
        "slug": "ai-resume-analyzer",
        "title": "AI Resume Analyzer",
        "category": "Data & Analytics",
        "role": "Full-stack project",
        "shortDesc": "A résumé-to-job-description comparison tool with a score breakdown and suggestions for skills to highlight.",
        "tech": [
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "spaCy"
        ],
        "highlights": [
            "Parses PDF, DOCX and text résumés for comparison with a target job description.",
            "Normalizes skills and shows a weighted score breakdown rather than just a number.",
            "Highlights gaps and possible improvements. The score is guidance, not a hiring decision."
        ],
        "timeline": "2026",
        "coverMark": "CV",
        "coverDetail": "Parse · compare · score",
        "githubUrl": "https://github.com/Jignesh5049/Resume-ana"
    },
    {
        "id": 109,
        "slug": "sahaay-ai",
        "title": "Sahaay AI",
        "category": "AI & Automation",
        "role": "Offline-first prototype",
        "shortDesc": "A multilingual intake prototype that organizes metro passenger complaints into reviewable work items.",
        "tech": [
            "React",
            "TypeScript",
            "IndexedDB"
        ],
        "highlights": [
            "Handles Gujarati, Hindi and English text, including mixed-language entries.",
            "Groups complaints by department and flags likely duplicates using local rules.",
            "Keeps drafts and work items on-device for staff review when connectivity is limited."
        ],
        "timeline": "2026",
        "coverMark": "SA",
        "coverDetail": "Intake · triage · offline",
        "githubUrl": "https://github.com/Jignesh5049/matro-hacks"
    },
    {
        id: 11,
        slug: "biznest-business-enablement-platform",
        cardTitle: "BizNest",
        coverIndex: 1,
        title: "BizNest - Business Enablement Platform",
        category: "Web Development",
        shortDesc:
            "Full-stack web platform for small and home-based businesses with inventory control, order tracking, customer management, and a storefront.",
        tech: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"],
        timeline: "2026",
        role: "Full Stack Developer",
        liveUrl: "https://bizenst.vercel.app/",
        githubUrl: "https://github.com/Jignesh5049/biznest",
        imagesKey: "biznest",
        highlights: [
            "Built a dual-role web platform separating business-owner operations from customer storefront flows.",
            "Implemented dashboards, analytics, inventory control, order tracking, and daily expense logging.",
            "Added customer product browsing, ratings and reviews, wishlists, saved delivery addresses, and support tickets.",
            "Configured role-based authentication and MongoDB persistence shared with the mobile apps.",
        ],
    },
    {
        id: 8,
        slug: "vintage-rides-hub",
        cardTitle: "Vintage Rides Hub",
        coverIndex: 1,
        title: "Vintage Rides Hub - Car Rental & Sales Platform",
        category: "Web Development",
        shortDesc:
            "Full-stack car marketplace supporting rentals, buying, selling, and ML-based vehicle price estimation.",
        tech: ["React", "Python", "Flask", "ML", "Data Analytics"],
        timeline: "2025",
        role: "Full Stack Developer",
        imagesKey: "vrh",
        githubUrl: "https://github.com/Jignesh5049/vintage-rides-hub",
        highlights: [
            "Built unified listing workflows for renting, buying, and selling vehicles.",
            "Trained a Python regression model served via Flask to estimate resale prices from historical listings.",
            "Implemented search filters, booking modals, and availability updates.",
            "Structured the React frontend with Context API state for dynamic vehicle listings.",
        ],
    },
    {
        id: 1,
        slug: "flipkart-mobile-sales-analytics",
        cardTitle: "Flipkart Sales Analytics",
        title: "Flipkart Mobile Sales Data Visualization & Price Prediction",
        category: "Data & Analytics",
        shortDesc:
            "Exploratory analysis and price-prediction modeling on Flipkart smartphone listings using Python and Scikit-learn.",
        tech: ["Python", "Pandas", "Matplotlib", "Scikit-learn", "Jupyter"],
        timeline: "2025",
        role: "Data Analyst & ML Engineer",
        githubUrl: "https://github.com/Jignesh5049/flipkart-mobile-sales-analytics",
        highlights: [
            "Cleaned and analyzed Flipkart mobile phone listings to compare brand pricing, RAM/storage tiers, and ratings.",
            "Plotted price distributions and feature correlation charts with Matplotlib.",
            "Trained regression models in Scikit-learn to estimate phone prices from hardware specs.",
            "Evaluated feature importance to identify which hardware specs drive retail price differences.",
        ],
    },
    {
        id: 2,
        slug: "flightaware-travel-booking",
        cardTitle: "FlightAware",
        title: "FlightAware - Travel Booking Web Platform",
        category: "UI/UX",
        shortDesc:
            "Travel-booking web UI concept with flight search, curated destination packages, and service breakdowns.",
        tech: ["Figma", "UI Design", "Web"],
        timeline: "2025",
        role: "Product Designer",
        imagesKey: "fa",
        highlights: [
            "Designed the hero search bar, destination filter sections, and newsletter signup layout.",
            "Organized travel packages and booking services into scannable grid cards.",
            "Paired large destination photography with clear hierarchy for trip selection.",
        ],
    },
    {
        id: 4,
        slug: "frutify-fresh-fruits",
        cardTitle: "Frutify",
        title: "Frutify - Fresh Fruits & Juice Ordering App",
        category: "Mobile Apps",
        shortDesc:
            "Mobile grocery and juice ordering UI with onboarding, category filters, product cards, and cart checkout.",
        tech: ["Figma", "Mobile UI", "Prototyping"],
        timeline: "2025",
        role: "UI/UX Designer",
        imagesKey: "f",
        hasMobileScreenshots: true,
        highlights: [
            "Built a bright fruit-focused palette with clear pricing tags and product cards.",
            "Designed category filters, rating indicators, add-to-cart controls, and bottom navigation.",
            "Connected splash, sign-in, catalog, and cart screens into an interactive Figma prototype.",
        ],
    },
    {
        id: 7,
        slug: "staymajestic-hotel-booking",
        cardTitle: "StayMajestic",
        title: "StayMajestic - Hotel Booking Website",
        category: "UI/UX",
        shortDesc:
            "Hotel booking web UI concept featuring a dark hero search bar, destination highlights, and FAQ accordions.",
        tech: ["Figma", "UI Design", "Web"],
        timeline: "2025",
        role: "Product Designer",
        imagesKey: "sm",
        highlights: [
            "Composed a dark-toned hero section with location search and membership callouts.",
            "Structured destination cards and room highlights with balanced spacing and contrast.",
            "Added collapsible FAQ blocks to keep booking policies easy to scan.",
        ],
    },
    {
        id: 6,
        slug: "krishimitra-farm-marketplace",
        cardTitle: "KrishiMitra",
        title: "KrishiMitra - Farmer-to-Consumer Ecommerce App",
        category: "Mobile Apps",
        shortDesc:
            "Farm-to-consumer marketplace UI connecting local growers with buyers through direct product listings and farmer profiles.",
        tech: ["Figma", "Design Systems", "Mobile"],
        timeline: "2024",
        role: "Product Designer",
        imagesKey: "km",
        hasMobileScreenshots: true,
        highlights: [
            "Designed category browsing, produce detail pages, farmer profile cards, and cart checkout screens.",
            "Used a clean green-and-white palette with straightforward typography for readability.",
            "Surfaced grower origin details alongside pricing to support direct farm orders.",
        ],
    },
    {
        id: 5,
        slug: "hobbyclass-learning",
        cardTitle: "HobbyClass",
        title: "HobbyClass - Online Hobby Learning Website",
        category: "UI/UX",
        shortDesc:
            "Class discovery web concept for art, dance, music, and tech courses with tutor profiles and quick signup.",
        tech: ["Figma", "Component Library", "Web"],
        timeline: "2024",
        role: "Product Designer",
        imagesKey: "hc",
        highlights: [
            "Designed the hero signup form, subject filter tabs, and featured tutor carousel.",
            "Created reusable instructor cards with hover states and rating badges.",
            "Applied a calm blue palette with clear vertical spacing across landing sections.",
        ],
    },
];

export const getProjectBySlug = (slug) =>
    PROJECTS.find((project) => project.slug === slug);
