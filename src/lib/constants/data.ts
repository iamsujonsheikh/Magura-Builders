import {
    BedDouble, Bath, DoorOpen, UtensilsCrossed, Sofa, ChefHat,
    Landmark, Users,
    Building2, LayoutGrid, PaintRoller, Zap, ArrowUpDown, Fuel, Car, Droplets, ShieldCheck, Wallet,
    Building2 as Building2Status, KeyRound, Ban,
    MapPinned, ClipboardCheck, ScrollText, PiggyBank,
} from "lucide-react";

// ==================== NAVIGATION ====================
// Navbar ও Footer উভয় জায়গায় ব্যবহৃত হয়
export const NAV_ITEMS = [
    { label: "প্রজেক্ট", href: "#projects" },
    { label: "প্রজেক্ট বিস্তারিত", href: "#project-overview" },
    { label: "স্পেসিফিকেশন", href: "#specifications" },
    { label: "ফ্ল্যাট ইউনিট", href: "#flat-units" },
] as const;

// ==================== HERO ====================
export const HERO_CONTENT = {
    titleTop: "মাগুরার মাটিতে",
    titleBottom: "আপনার স্বপ্নের ঠিকানা",
    subtitle:
        "মাগুরার মাটিতে শুরু হচ্ছে নতুন এক যাত্রা — যার ভিত্তি মজবুত, প্রতিশ্রুতি স্বচ্ছ। মাগুরা বিল্ডার্স জমি নির্বাচন থেকে হস্তান্তর পর্যন্ত প্রতিটি ধাপে থাকে আপনার পাশে। মানসম্পন্ন নির্মাণ, সময়মতো ডেলিভারি আর নির্ভরযোগ্য সেবা নিয়ে আমরা গড়ে তুলছি মাগুরার সবচেয়ে বিশ্বস্ত আবাসন প্রকল্প।",
    ctaPrimary: "চলমান প্রকল্প দেখুন",
    ctaSecondary: "কথা বলুন আমাদের সাথে",
} as const;

// ==================== PROJECT MISSION ====================
export const MISSION_STATS = [
    { label: "অবস্থান", value: "মাগুরা সদর, মাগুরা" },
    { label: "প্রকল্পের ধরন", value: "৭ তলা আবাসিক ভবন" },
    { label: "নির্মাণ শুরু", value: "জানুয়ারি ২০২৫" },
    { label: "হস্তান্তরের লক্ষ্যমাত্রা", value: "ডিসেম্বর ২০২৭" },
] as const;

// ==================== ONGOING PROJECTS (PHOTO GALLERY) ====================
export const PROJECT_PHOTOS = [
    { src: "/images/construction/1.webp", caption: "মূল স্ট্রাকচার, নির্মাণ শ্রমিকদের কর্মব্যস্ততা" },
    { src: "/images/construction/2.webp", caption: "ফ্লোর অনুযায়ী নির্মাণ অগ্রগতি" },
    { src: "/images/construction/3.webp", caption: "৫ম তলা পর্যন্ত ঢালাই সম্পন্ন" },
] as const;

// ==================== BEFORE / AFTER SLIDER ====================
export const BEFORE_AFTER_CONTENT = {
    title: "নির্মাণ থেকে নিজের ঘর — নিজের চোখে দেখুন",
    subtitle: "একই ফ্ল্যাট, দুই সময়ে। স্লাইড করে দেখুন কাঁচা কাঠামো থেকে কীভাবে গড়ে উঠছে একটি সম্পূর্ণ বাড়ি।",
    beforeLabel: "আগে",
    afterLabel: "এখন",
} as const;

// ==================== PROJECT OVERVIEW ====================
export const OVERVIEW_ITEMS = [
    {
        icon: LayoutGrid,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "Typical Floor",
        details: ["প্রতি তলায় ২টি ফ্ল্যাট", "প্রতি ফ্ল্যাটের উল্লেখিত এরিয়া: ১,৫৮৮ বর্গফুট"],
    },
    {
        icon: Building2,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "Building Footprint",
        details: ["প্লানে মোট মাত্রা: ৫৫' × ৪৭'-৩\"", "কেন্দ্রীয় সিঁড়ি ও লিফট লবি"],
    },
    {
        icon: BedDouble,
        accent: "border-t-red-400",
        iconColor: "text-red-400",
        title: "Apartment Mix",
        details: ["প্রতি ফ্ল্যাটে ৩টি বেডরুম", "Drawing + Dining + Kitchen + Toilets + Balcony"],
    },
];

export const SPACE_PLAN_ITEMS = [
    {
        icon: BedDouble,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "৩টি বেডরুম",
        measurements: ["১২′-৩″ × ১৩′-০″", "১২′-২″/১২′-৩″ × ১৩′-০″", "১০′-১১″ × ১০′-৩″"],
        note: "পরিবারের ব্যবহার উপযোগী তিন-বেডরুম কনফিগারেশন।",
    },
    {
        icon: Sofa,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "লিভিং ও ডাইনিং",
        measurements: ["Drawing : ১৬′-৬″ × ১১′-৮″", "Dining : ৮′-৫″ × ৭′-৮″", "Kitchen : ৭′-৩″ × ৬′-০″"],
        note: "সামনের দিকে ব্যালকনি এবং কেন্দ্রীয় প্রবেশপথ।",
    },
    {
        icon: Bath,
        accent: "border-t-red-400",
        iconColor: "text-red-400",
        title: "টয়লেট ও ব্যালকনি",
        measurements: ["Attached Toilet : ৮′-০″ × ৪′-০″", "Common Toilet : ৭′-০″ × ৪′-০″", "Balcony : ৮′-০″ × ৪′-০″"],
        note: "প্রদত্ত প্ল্যানে প্রতি ইউনিটে একাধিক টয়লেট ও ব্যালকনি দেখানো হয়েছে।",
    },
];

export const PRICING_ITEMS = [
    {
        icon: Wallet,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "সেমি কমপ্লিট",
        rate: "৳ ২,২০০ / বর্গফুট",
        calc: "১,১৮৮ বর্গফুট × ৳২,২০০ = ৳ ২৬,১৩,৬০০",
        total: "≈ ২৬.১৪ লক্ষ টাকা",
    },
    {
        icon: Landmark,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "ফুল কমপ্লিট",
        rate: "৳ ২,৮০০ / বর্গফুট",
        calc: "১,১৮৮ বর্গফুট × ৳২,৮০০ = ৳ ৩৩,২৬,৪০০",
        total: "≈ ৩৩.২৬ লক্ষ টাকা",
    },
];

export const COMPARISON_ROWS = [
    { label: "স্ট্রাকচার + প্লাস্টার", semi: true, full: true },
    { label: "লিফট/জেনারেটর/গেইট/গ্যারেজ", semi: true, full: true },
    { label: "দরজার পাল্লা", semi: false, full: true },
    { label: "ভিতরের রং", semi: false, full: true },
    { label: "টাইলস ও ফিটিংস", semi: false, full: true },
    { label: "স্যানিটারি ফিটিংস", semi: false, full: true },
    { label: "ইলেকট্রিক ফিটিংস", semi: false, full: true },
] as const;

export const READY_FLAT_ITEMS = [
    {
        icon: DoorOpen,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "দরজা ও জানালা",
        details: [
            "প্রবেশদ্বারে মেহগনি কাঠের দরজা",
            "উন্নত মানের ডোর লক ও সিটকানি",
            "ডোর ভিউ",
            "৩″ অ্যালুমিনিয়াম সেকশন স্লাইডিং জানালা",
            "৫ মিমি পুরু হোয়াইট গ্লাস",
            "পেইন্টসহ মশা ও এসএস ফ্রেম নিরাপত্তা গ্রিল",
        ],
    },
    {
        icon: PaintRoller,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "ফ্লোর, রং ও কিচেন",
        details: [
            "উন্নত মানের ফ্লোর টাইলস",
            "বাথ/কিচেন টাইলসের নির্দিষ্ট সাইজ অপশন",
            "ভিতরে বার্জার/এশিয়ান পেইন্ট",
            "সিলিং ও প্লাস্টিক পেইন্ট",
            "বাইরের দেয়ালে আবহাওয়া প্রতিরোধী কোট",
            "ডাবল বার্নার গ্যাস লাইন ও উন্নত সিঙ্ক",
        ],
    },
    {
        icon: Zap,
        accent: "border-t-red-400",
        iconColor: "text-red-400",
        title: "বাথ ও ইলেকট্রিক",
        details: [
            "উন্নত গ্রাফিক্স PVC বাথরুম দরজা",
            "আয়না, শেলফ ও লাইট পয়েন্ট",
            "শাওয়ার, টাওয়েল রেল, টয়লেট পেপার র‍্যাক",
            "উন্নত পাইপ ও স্যানিটারি ফিটিংস",
            "১ নং BRB BBS / কেবল",
            "MK / সমমান সুইচ, পৃথক মিটার ও আর্থিং",
        ],
    },
];

export const COMMON_FACILITIES = [
    { icon: ArrowUpDown, title: "লিফট", desc: "কমন চলাচলের জন্য" },
    { icon: Fuel, title: "জেনারেটর", desc: "পানি পাম্প, কমন স্পেস, লিফট ও পার্কিং লাইনের ব্যবস্থা" },
    { icon: Car, title: "গ্যারেজ", desc: "কমপ্লিট গ্যারেজ; গাড়ি পার্কিং আলাদা ক্রয়যোগ্য" },
    { icon: Droplets, title: "স্যানিটারি", desc: "মেইন লাইন ও পানি সরবরাহ অবকাঠামো" },
    { icon: ShieldCheck, title: "নিরাপত্তা", desc: "মূল গেইট, গ্রিল ও কমন এরিয়া" },
];

// ==================== BUYING GUIDE ====================
export const BUYING_GUIDE_ITEMS = [
    {
        icon: MapPinned,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "এলাকা যাচাই করুন",
        body: "মূল সড়ক, স্কুল-কলেজ, হাসপাতাল ও বাজার থেকে দূরত্ব দেখে নিন। শিমুলিয়া এলাকা মাগুরা শহরের কেন্দ্রের কাছাকাছি হলেও যাতায়াত-ব্যবস্থা নিজে যাচাই করে নেওয়াই ভালো।",
    },
    {
        icon: Building2,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "ভবনের কমন সুবিধা দেখুন",
        body: "লিফট, জেনারেটর ব্যাকআপ, পার্কিং ও নিরাপত্তা ব্যবস্থা — এগুলো একবার বুকিং দেওয়ার পর পরিবর্তন করা যায় না, তাই আগেভাগেই দেখে নেওয়া উচিত।",
    },
    {
        icon: ClipboardCheck,
        accent: "border-t-red-400",
        iconColor: "text-red-400",
        title: "নির্মাণাধীন অবস্থায় সাইট দেখুন",
        body: "প্রকল্প চলাকালীন সরাসরি সাইটে গিয়ে ব্যবহৃত রড-সিমেন্টের মান ও নির্মাণকাজের অগ্রগতি নিজ চোখে দেখে নেওয়ার সুযোগ থাকলে সেটা কাজে লাগান।",
    },
    {
        icon: PiggyBank,
        accent: "border-t-secondary",
        iconColor: "text-secondary",
        title: "বাজেট ও কিস্তি পরিকল্পনা মেলান",
        body: "সেমি ও ফুল কমপ্লিট — দুই রেটের হিসাব আলাদাভাবে করুন, আর সরকারি চাকরিজীবী হলে বিশেষ সুদ হারের কিস্তি সুবিধাটাও মাথায় রাখুন।",
    },
    {
        icon: ScrollText,
        accent: "border-t-emerald-400",
        iconColor: "text-emerald-400",
        title: "দলিল ও চুক্তি পড়ে বুঝে নিন",
        body: "জমির দলিল, নকশার অনুমোদন ও বুকিং চুক্তির শর্তাবলি সইয়ের আগে ভালোভাবে পড়ুন। জটিল মনে হলে আইনজীবীর সাহায্য নিন।",
    },
] as const;

// ==================== FLAT UNITS ====================
// Order: বেডরুম, ডাইনিং, লিভিং, বাথরুম, কিচেন, বারান্দা
// (2-column grid এ বাম-ডান সাজানোর জন্য এই order গুরুত্বপূর্ণ)
export const FLAT_UNITS = [
    {
        id: "A",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        size: "১৩৯৮ SFT (Gross)",
        available: true,
        availableCount: 1,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৩টি" },
        ],
    },
    {
        id: "B",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        size: "১৩৮০ SFT (Gross)",
        available: false,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৩টি" },
        ],
    },
    {
        id: "C",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        size: "১৫৯০ SFT (Gross)",
        available: false,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৪টি" },
        ],
    },
];

// ==================== LOAN INTEREST ====================
export const LOAN_PLANS = [
    {
        id: "govt",
        icon: Landmark,
        title: "সরকারি চাকরিজীবী",
        subtitle: "Government Job Holder",
        rate: "৪%",
        highlight: true,
        features: [
            "স্বল্প সুদে দীর্ঘমেয়াদী কিস্তি সুবিধা",
            "সহজ ডকুমেন্টেশন প্রক্রিয়া",
            "অগ্রাধিকার ভিত্তিতে বুকিং কনফার্মেশন",
            "নমনীয় কিস্তি পরিশোধের সময়সূচি",
        ],
    },
    {
        id: "general",
        icon: Users,
        title: "সাধারণ ক্রেতা",
        subtitle: "General Buyer",
        rate: "৯%",
        highlight: false,
        features: [
            "সবার জন্য উন্মুক্ত কিস্তি সুবিধা",
            "সহজ শর্তে ঋণ প্রাপ্তির সুযোগ",
            "স্বচ্ছ ও ঝামেলাবিহীন প্রক্রিয়া",
            "নির্ধারিত সময়সূচি অনুযায়ী পরিশোধ",
        ],
    },
];

// ==================== BOOKING PROCESS ====================
export const BOOKING_STEPS = [
    { number: 1, label: "ফ্ল্যাট ও ফ্লোর নির্বাচন" },
    { number: 2, label: "সেমি / ফুল অপশন নির্বাচন" },
    { number: 3, label: "মূল্য ও অতিরিক্ত চার্জ নিশ্চিতকরণ" },
    { number: 4, label: "বুকিং ও চুক্তি" },
    { number: 5, label: "কিস্তি / পেমেন্ট পরিকল্পনা" },
    { number: 6, label: "হস্তান্তর ও রেজিস্ট্রেশন" },
] as const;

// ==================== BOOKING STATUS ====================
export type UnitStatus = Record<"A" | "B" | "C" | "D" | "E" | "F" | "G", 0 | 1>;

export const BOOKING_FLOORS: { floor: string; units: UnitStatus }[] = [
    { floor: "২য়", units: { A: 0, B: 0, C: 0, D: 1, E: 0, F: 1, G: 0 } },
    { floor: "৩য়", units: { A: 0, B: 0, C: 0, D: 1, E: 0, F: 0, G: 0 } },
    { floor: "৪র্থ", units: { A: 0, B: 0, C: 0, D: 0, E: 1, F: 0, G: 0 } },
    { floor: "৫ম", units: { A: 0, B: 0, C: 0, D: 1, E: 0, F: 0, G: 0 } },
    { floor: "৬ষ্ঠ", units: { A: 0, B: 0, C: 0, D: 1, E: 0, F: 0, G: 0 } },
    { floor: "৭ম", units: { A: 0, B: 0, C: 0, D: 1, E: 1, F: 0, G: 0 } },
    { floor: "৮ম", units: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0 } },
    { floor: "৯ম", units: { A: 0, B: 0, C: 0, D: 1, E: 1, F: 0, G: 0 } },
    { floor: "১০ম", units: { A: 1, B: 0, C: 0, D: 0, E: 0, F: 1, G: 1 } },
];

export const BOOKING_UNIT_KEYS: (keyof UnitStatus)[] = ["A", "B", "C", "D", "E", "F", "G"];

export const BOOKING_FILTERS: { id: "all" | "available" | "sold"; label: string; icon: typeof Building2Status }[] = [
    { id: "all", label: "সব ইউনিট", icon: Building2Status },
    { id: "available", label: "খালি আছে", icon: KeyRound },
    { id: "sold", label: "বিক্রি হয়েছে", icon: Ban },
];

// ==================== FAQ ====================
export const FAQS = [
    {
        q: "প্রকল্পের বর্তমান অগ্রগতি কেমন?",
        a: "মাগুরা সদরে আমাদের প্রথম প্রকল্পের নির্মাণকাজ চলমান রয়েছে। ভিত্তি ও কাঠামোগত কাজ শুরু হয়ে গেছে এবং নির্ধারিত সময়সূচি অনুযায়ী এগিয়ে চলছে।",
    },
    {
        q: "ফ্ল্যাট বুকিং দিতে কী কী কাগজপত্র লাগবে?",
        a: "জাতীয় পরিচয়পত্র, পাসপোর্ট সাইজ ছবি এবং প্রাথমিক বুকিং মানি প্রয়োজন হবে। বিস্তারিত জানতে আমাদের অফিসে যোগাযোগ করুন বা কন্টাক্ট ফর্মের মাধ্যমে বার্তা পাঠান।",
    },
    {
        q: "পেমেন্ট কিস্তিতে পরিশোধ করা যাবে কি?",
        a: "হ্যাঁ, আমরা সহজ কিস্তি সুবিধা দিয়ে থাকি। বুকিং মানির পর নির্মাণকাজের অগ্রগতি অনুযায়ী কিস্তি পরিশোধের সুযোগ রয়েছে।",
    },
    {
        q: "পার্কিং ও নিরাপত্তা ব্যবস্থা কেমন থাকবে?",
        a: "প্রতিটি ভবনে পর্যাপ্ত পার্কিং সুব্যবস্থা, ২৪/৭ সিসি ক্যামেরা নজরদারি এবং জেনারেটর ব্যাকআপ থাকবে।",
    },
    {
        q: "প্রকল্প হস্তান্তরের সম্ভাব্য সময়কাল কত?",
        a: "নির্মাণকাজের ধরন ও অবস্থান অনুযায়ী সময়কাল ভিন্ন হতে পারে। নির্দিষ্ট প্রকল্পের সম্ভাব্য হস্তান্তর তারিখ জানতে আমাদের সাথে সরাসরি যোগাযোগ করুন।",
    },
];

// ==================== WHATSAPP WIDGET ====================
export const WHATSAPP_CONTENT = {
    agentPhoto: "/images/profile.webp",
    icon: "/images/whatsapp.png",
    message: "আসসালামু আলাইকুম। মারিয়ামস টাওয়ার সম্পর্কে কিছু জানতে চান?",
} as const;