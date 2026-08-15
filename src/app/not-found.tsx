import { MapPinOff } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

// NOT FOUND PAGE
const NotFound = () => {
    return (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-32 text-center">
            {/* Icon */}
            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${glassCard.base}`}>
                <MapPinOff className="h-7 w-7 text-secondary" strokeWidth={2} />
            </div>

            {/* 404 code */}
            <p className="font-heading text-6xl font-bold text-secondary sm:text-7xl">
                ৪০৪
            </p>

            {/* Message */}
            <div className="max-w-md">
                <h2 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                    পেজটি খুঁজে পাওয়া যায়নি
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                    আপনি যে পেজটি খুঁজছেন তা হয়তো সরিয়ে ফেলা হয়েছে বা কখনো ছিল না।
                    ঠিকানাটি আরেকবার যাচাই করুন, অথবা হোমপেজে ফিরে যান।
                </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                    href="/"
                    className="rounded-md bg-linear-to-br from-[#e8c877] via-secondary to-[#8a6512] px-6 py-3 text-sm font-semibold text-primary-dark shadow-lg shadow-secondary/20 transition-transform hover:-translate-y-0.5"
                >
                    হোমপেজে ফিরুন
                </a>
                <a
                    href="/#contact"
                    className="rounded-md border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-secondary hover:text-secondary"
                >
                    যোগাযোগ করুন
                </a>
            </div>
        </div>
    );
};

export default NotFound;