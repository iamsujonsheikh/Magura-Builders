"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

// DEFAULT ERROR PAGE
const Error = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {

    useEffect(() => {
        console.error("Route error:", error);
    }, [error]);

    return (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-32 text-center">
            {/* Icon */}
            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${glassCard.base}`}>
                <TriangleAlert className="h-7 w-7 text-secondary" strokeWidth={2} />
            </div>

            {/* Message */}
            <div className="max-w-md">
                <h2 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                    কিছু একটা ভুল হয়েছে
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                    পেজটি লোড করতে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন, অথবা
                    হোমপেজে ফিরে যান।
                </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                    onClick={() => reset()}
                    className="rounded-md bg-linear-to-br from-[#e8c877] via-secondary to-[#8a6512] px-6 py-3 text-sm font-semibold text-primary-dark shadow-lg shadow-secondary/20 transition-transform hover:-translate-y-0.5"
                >
                    আবার চেষ্টা করুন
                </button>
                <a
                    href="/"
                    className="rounded-md border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-secondary hover:text-secondary"
                >
                    হোমপেজে ফিরুন
                </a>
            </div>
        </div>
    );
};

export default Error;