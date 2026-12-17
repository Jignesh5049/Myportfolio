import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import f3 from "../assets/f3.png";
import f4 from "../assets/f4.png";
import fa1 from "../assets/fa1.png";
import fa2 from "../assets/fa2.png";
import fa3 from "../assets/fa3.png";
import fe1 from "../assets/fe-1.png";
import fe2 from "../assets/fe-2.png";
import fe3 from "../assets/fe-3.png";
import fe4 from "../assets/fe-4.png";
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
import et1 from "../assets/ET-1.jpeg";
import et2 from "../assets/ET-2.jpeg";
import qu1 from "../assets/Qu-1.jpeg";
import qu2 from "../assets/Qu-2.jpeg";
import qu3 from "../assets/Qu-3.jpeg";
import biznest1 from "../assets/b.png";
import biznest2 from "../assets/b1.png";
import biznest3 from "../assets/b2.png";
import bn from "../assets/bn.jpeg";
import bn1 from "../assets/bn1.jpeg";
import bn2 from "../assets/bn2.jpeg";
import bn3 from "../assets/bn3.jpeg";
import bn4 from "../assets/bn4.jpeg";
import bns from "../assets/bns.jpeg";
import bns1 from "../assets/bns1.jpeg";
import bns2 from "../assets/bns2.jpeg";
import bns3 from "../assets/bns3.jpeg";
import bns4 from "../assets/bns4.jpeg";

export const PROJECT_IMAGES = {
    fa: [fa1, fa2, fa3],
    f: [f1, f2, f3, f4],
    fe: [fe1, fe2, fe3, fe4],
    hc: [hcPic1, hcPic2, hcPic3],
    km: [km1, km2, km3, km4],
    sm: [sm1, sm2, sm3],
    vrh: [vrh1, vrh2, vrh3, vrh4, vrh5],
    et: [et1, et2],
    qu: [qu1, qu2, qu3],
    biznest: [biznest1, biznest2, biznest3],
    bn: [bn, bn1, bn2, bn3, bn4],
    bns: [bns, bns1, bns2, bns3, bns4],
};

export const PROJECT_CATEGORIES = [
    "All",
    "Web Development",
    "UI/UX",
    "Mobile Apps",
    "Data & Analytics",
];

export const PROJECTS = [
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
        id: 12,
        slug: "biznest-mobile-business-app",
        cardTitle: "BizNest Mobile",
        coverIndex: 1,
        title: "BizNest - Mobile Business App",
        category: "Mobile Apps",
        shortDesc:
            "Business-owner mobile app for managing products, inventory, orders, customers, and daily expenses from a phone.",
        tech: ["React Native", "Node.js", "MongoDB", "JWT", "Supabase"],
        timeline: "2026",
        role: "Mobile Developer",
        imagesKey: "bn",
        hasMobileScreenshots: true,
        githubUrl: "https://github.com/Jignesh5049/biznest-mobile",
        highlights: [
            "Built owner dashboard screens showing revenue, order counts, profit summaries, and recent activity.",
            "Implemented product creation, pricing updates, and stock-level controls.",
            "Added customer and order management screens to track payment status, fulfillment progress, and purchase history.",
            "Integrated expense tracking, support ticket handling, and JWT-authenticated role access.",
        ],
    },
    {
        id: 13,
        slug: "biznest-shop-mobile-customer-app",
        cardTitle: "BizNest Shop",
        coverIndex: 0,
        title: "BizNest Shop - Mobile Customer App",
        category: "Mobile Apps",
        shortDesc:
            "Customer mobile shopping app with store discovery, search filters, cart checkout, order tracking, and support tickets.",
        tech: ["React Native", "Node.js", "MongoDB", "JWT", "Supabase"],
        timeline: "2026",
        role: "Mobile Developer",
        imagesKey: "bns",
        hasMobileScreenshots: true,
        githubUrl: "https://github.com/Jignesh5049/biznest-shop-mobile",
        highlights: [
            "Built storefront browsing with search and category filtering across local sellers.",
            "Implemented product reviews, wishlist saving, and cart-to-checkout flows.",
            "Added live order status tracking, order history, and delivery address management.",
            "Connected customer support ticket creation and login to the shared MongoDB backend.",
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
        id: 9,
        slug: "expense-tracker-flutter",
        cardTitle: "Expense Tracker",
        title: "Expense Tracker - Personal Finance Management App",
        category: "Mobile Apps",
        shortDesc:
            "Flutter expense tracker with category breakdowns, swipe-to-delete with undo, and spending charts.",
        tech: ["Flutter", "Dart", "Charts", "State Management"],
        timeline: "2025",
        role: "Flutter Developer",
        imagesKey: "et",
        hasMobileScreenshots: true,
        githubUrl: "https://github.com/Jignesh5049/expense-tracker-flutter",
        highlights: [
            "Built daily expense logging organized by category with quick entry forms.",
            "Implemented swipe-to-delete gestures with snackbar undo support.",
            "Added bar and category charts to visualize monthly spending distribution.",
            "Persisted expense entries locally with date-based filtering and sorting.",
        ],
    },
    {
        id: 10,
        slug: "flutter-quiz-master",
        cardTitle: "Flutter Quiz Master",
        title: "Flutter Quiz Master - Interactive Learning App",
        category: "Mobile Apps",
        shortDesc:
            "Flutter quiz app for practicing framework concepts with instant scoring and answer breakdowns.",
        tech: ["Flutter", "Dart", "Quiz Logic", "UI Animation"],
        timeline: "2025",
        role: "Flutter Developer",
        imagesKey: "qu",
        hasMobileScreenshots: true,
        githubUrl: "https://github.com/Jignesh5049/flutter-quiz-master",
        highlights: [
            "Created multiple-choice question flows covering core Flutter and Dart concepts.",
            "Built a summary screen displaying total score, percentage, and question-by-question answer review.",
            "Added clear visual states distinguishing selected answers from correct options.",
            "Structured screen transitions and question state without external quiz packages.",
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
        id: 3,
        slug: "foodieexpress-food-delivery",
        cardTitle: "FoodieExpress",
        title: "foodieExpress - Food Delivery Mobile App",
        category: "Mobile Apps",
        shortDesc:
            "Mobile food delivery UI covering restaurant search, menu customization, cart checkout, and order status screens.",
        tech: ["Figma", "Mobile UI", "Prototyping"],
        timeline: "2025",
        role: "UI/UX Designer",
        imagesKey: "fe",
        hasMobileScreenshots: true,
        highlights: [
            "Designed restaurant discovery screens with search, category filters, ratings, and delivery times.",
            "Laid out menu detail cards with dish descriptions, pricing, and item add-ons.",
            "Prototyped cart quantity controls, checkout summaries, and payment method selection.",
            "Designed live order progress screens with delivery milestones and ETA updates.",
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
