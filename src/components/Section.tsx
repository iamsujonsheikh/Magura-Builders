import { ReactNode } from "react";

const maxWidthMap = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-5xl",
    xl: "max-w-6xl",
    full: "max-w-none",
} as const;

// vertical spacing (উপরে-নিচে দূরত্ব) প্রিসেট — সেকশন টু সেকশন সমান দূরত্ব বজায় রাখতে
const spacingMap = {
    sm: "py-6 sm:py-12",
    md: "py-8 sm:py-16",
    lg: "py-12 sm:py-18",
    none: "",
} as const;

export type SectionProps = {
    /** anchor id, নেভবার লিংক / স্ক্রল-স্পাই এর জন্য (যেমন "contact", "faq") */
    id?: string;
    /** ভেতরের কন্টেন্ট এর সর্বোচ্চ প্রস্থ — ডিফল্ট "xl" (max-w-6xl) */
    maxWidth?: keyof typeof maxWidthMap;
    /** সেকশনের উপরে-নিচে প্যাডিং — ডিফল্ট "md" */
    spacing?: keyof typeof spacingMap;
    /** <section> ট্যাগে অতিরিক্ত className */
    className?: string;
    /** ভেতরের max-width কন্টেইনারে অতিরিক্ত className */
    containerClassName?: string;
    children: ReactNode;
};

// COMMON RESPONSIVE SECTION WRAPPER
export const Section = ({
    id,
    maxWidth = "xl",
    spacing = "md",
    className = "",
    containerClassName = "",
    children,
}: SectionProps) => {
    return (
        <section
            id={id}
            className={`relative z-10 px-3 ${spacingMap[spacing]} ${className}`.trim()}
        >
            <div
                className={`mx-auto w-full ${maxWidthMap[maxWidth]} ${containerClassName}`.trim()}
            >
                {children}
            </div>
        </section>
    );
};