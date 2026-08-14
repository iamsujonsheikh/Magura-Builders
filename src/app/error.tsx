"use client";

import { useEffect } from "react";

// DEFAULT ERROR PAGE
const Error = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {

    useEffect(() => {
        console.error("Route error:", error);
    }, [error]);

    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-[#f7f4ea] px-6 py-32 text-center dark:bg-[#071e15]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#dcb24f]/40 bg-[#0b2e20]">
                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#dcb24f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
            </div>

            <div className="max-w-md">
                <h2 className="mb-2 text-xl font-semibold text-[#0f231a] dark:text-[#f3efe0]">
                    কিছু একটা ভুল হয়েছে
                </h2>
                <p className="text-sm text-[#3c4f45] dark:text-[#f3efe0]/70">
                    পেজটি লোড করতে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন, অথবা
                    হোমপেজে ফিরে যান।
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                    onClick={() => reset()}
                    className="rounded-md bg-linear-to-br from-[#e8c877] via-[#c9962e] to-[#8a6512] px-6 py-3 text-sm font-semibold text-[#0f231a] shadow-lg shadow-[#c9962e]/30 transition-transform hover:-translate-y-0.5"
                >
                    আবার চেষ্টা করুন
                </button>
                <a
                    href="/"
                    className="rounded-md border border-[#0f231a]/15 px-6 py-3 text-sm font-medium text-[#0f231a] transition-colors hover:border-[#c9962e] hover:text-[#8a6512] dark:border-[#f3efe0]/25 dark:text-[#f3efe0] dark:hover:border-[#dcb24f] dark:hover:text-[#dcb24f]"
                >
                    হোমপেজে ফিরুন
                </a>
            </div>
        </div>
    );
};

export default Error;