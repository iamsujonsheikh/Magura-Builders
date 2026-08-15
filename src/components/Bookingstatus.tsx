"use client"

import { useState, useMemo } from "react";
import { Check, X } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { BOOKING_FLOORS as FLOORS, BOOKING_UNIT_KEYS as UNIT_KEYS, BOOKING_FILTERS as FILTERS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// BOOKING STATUS COMPONENT
export const BookingStatus = () => {
    const [filter, setFilter] = useState<"all" | "available" | "sold">("all");
    const [hovered, setHovered] = useState<string | null>(null);

    const { totalAvailable, totalSold } = useMemo(() => {
        let avail = 0;
        let sold = 0;
        FLOORS.forEach((row) => {
            UNIT_KEYS.forEach((u) => {
                if (row.units[u] === 1) avail += 1;
                else sold += 1;
            });
        });
        return { totalAvailable: avail, totalSold: sold };
    }, []);

    const matches = (status: 0 | 1) => {
        if (filter === "all") return true;
        if (filter === "available") return status === 1;
        return status === 0;
    };

    // Grid template: fixed narrow columns on mobile so the table scrolls
    // horizontally instead of squeezing; from `sm` up the floor column
    // gets more room and unit columns flex to fill the full container width.
    const gridColsClass =
        "grid-cols-[88px_repeat(7,48px)] sm:grid-cols-[120px_repeat(7,1fr)]";

    return (
        <Section id="booking-status" spacing="md" maxWidth="lg">
            {/* Header */}
            <div className="text-center px-4 sm:px-0">
                <h2 className="font-heading text-xl font-semibold text-secondary sm:text-2xl md:text-3xl">
                    মারিয়ামস টাওয়ার
                </h2>
                <p className="mt-2 font-heading text-base font-semibold text-white sm:mt-3 sm:text-lg md:text-xl">
                    ফ্ল্যাট বুকিং স্ট্যাটাস
                </p>
                <p className="mt-2 text-xs text-white/70 sm:mt-3 sm:text-sm">
                    নিচের ব্লুপ্রিন্ট থেকে দেখে নিন কোন ফ্লোরের কোন ফ্ল্যাটটি বর্তমানে খালি আছে
                </p>
            </div>

            {/* Filter (left) + availability summary (right) */}
            <div className="mt-6 flex flex-col items-center justify-between gap-4 px-4 sm:mt-8 sm:flex-row sm:gap-5 sm:px-0">
                {/* Filter segmented control — left */}
                <div className="inline-flex w-full max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-sm sm:w-auto">
                    {FILTERS.map(({ id, label, icon: Icon }) => {
                        const active = filter === id;
                        return (
                            <button
                                key={id}
                                onClick={() => setFilter(id)}
                                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm ${active
                                    ? "bg-secondary text-primary-dark shadow-sm"
                                    : "text-white/70 hover:text-white"
                                    }`}
                            >
                                <Icon size={13} className="shrink-0 sm:hidden" />
                                <Icon size={14} className="hidden shrink-0 sm:block" />
                                {label}
                            </button>
                        );
                    })}
                </div>

                {/* Availability summary — right */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-xs sm:gap-x-8 sm:gap-y-2 sm:text-sm">
                    <span className="text-white/70">
                        <span className="font-bold text-emerald-400">{totalAvailable}</span>{" "}
                        মোট খালি আছে
                    </span>
                    <span className="text-white/70">
                        <span className="font-bold text-secondary">{totalSold}</span>{" "}
                        মোট বিক্রি হয়েছে
                    </span>
                </div>
            </div>

            {/* Blueprint table */}
            <div className={`mt-5 overflow-hidden ${glassCard.base}`}>
                {/* Horizontal scroll wrapper keeps the table usable as a fallback
                    on very narrow screens without needing to shrink text/targets
                    below a comfortable, tappable size. */}
                <div className="custom-scrollbar overflow-x-auto pb-3">
                    <div className="min-w-106 sm:min-w-0">
                        {/* Column header */}
                        <div
                            className={`grid bg-primary-dark text-[10px] font-semibold uppercase tracking-wider text-secondary sm:text-xs ${gridColsClass}`}
                        >
                            <div className="px-2 py-2.5 sm:px-4 sm:py-3">ফ্লোর</div>
                            {UNIT_KEYS.map((u) => (
                                <div key={u} className="px-1 py-2.5 text-center sm:px-2 sm:py-3">
                                    <span className="hidden sm:inline">Unit </span>
                                    {u}
                                </div>
                            ))}
                        </div>

                        {/* Rows */}
                        {FLOORS.map((row, ri) => (
                            <div
                                key={row.floor}
                                className={`grid items-center border-t border-white/10 ${gridColsClass}`}
                                style={{
                                    background: ri % 2 === 0 ? "transparent" : "rgba(255,255,255,0.03)",
                                }}
                            >
                                <div className="whitespace-nowrap px-2 py-2 text-xs font-semibold text-white sm:px-4 sm:py-3 sm:text-sm">
                                    {row.floor} তলা
                                </div>
                                {UNIT_KEYS.map((u) => {
                                    const status = row.units[u];
                                    const isAvailable = status === 1;
                                    const dim = !matches(status);
                                    const cellId = `${row.floor}-${u}`;
                                    return (
                                        <div key={u} className="flex justify-center py-1.5 sm:py-2.5">
                                            <button
                                                onMouseEnter={() => setHovered(cellId)}
                                                onMouseLeave={() => setHovered(null)}
                                                onTouchStart={() => setHovered(cellId)}
                                                onTouchEnd={() => setHovered(null)}
                                                className="relative flex h-7 w-7 items-center justify-center rounded-md transition-all duration-200 sm:h-8.5 sm:w-8.5 sm:rounded-lg"
                                                style={{
                                                    opacity: dim ? 0.25 : 1,
                                                    transform:
                                                        hovered === cellId && !dim ? "scale(1.12)" : "scale(1)",
                                                    background: isAvailable
                                                        ? "#E1BE68"
                                                        : "rgba(255,255,255,0.06)",
                                                    border: isAvailable
                                                        ? "1.5px solid #C69935"
                                                        : "1.5px solid rgba(255,255,255,0.15)",
                                                }}
                                                aria-label={
                                                    isAvailable ? `${u} ইউনিট খালি` : `${u} ইউনিট বিক্রি হয়েছে`
                                                }
                                            >
                                                {isAvailable ? (
                                                    <Check size={13} strokeWidth={3} color="#083E26" className="sm:hidden" />
                                                ) : (
                                                    <X size={13} strokeWidth={2.5} color="rgba(255,255,255,0.4)" className="sm:hidden" />
                                                )}
                                                {isAvailable ? (
                                                    <Check size={15} strokeWidth={3} color="#083E26" className="hidden sm:block" />
                                                ) : (
                                                    <X size={15} strokeWidth={2.5} color="rgba(255,255,255,0.4)" className="hidden sm:block" />
                                                )}
                                                {hovered === cellId && !dim && (
                                                    <div
                                                        className="absolute -top-8 z-10 whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-medium"
                                                        style={{ background: "#052A19", color: "#F4E9D4" }}
                                                    >
                                                        {row.floor}-{u} {isAvailable ? "খালি" : "বিক্রি"}
                                                    </div>
                                                )}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <p className="mt-2 text-center text-[10px] text-white/40 sm:hidden">
                ← ডানে-বামে স্ক্রল করে সব ফ্ল্যাট দেখুন →
            </p>

            <p className="mt-5 px-4 text-center text-[10px] text-white/50 sm:mt-6 sm:px-0 sm:text-[11px]">
                *স্ট্যাটাস প্রতিনিয়ত আপডেট করা হয়। সর্বশেষ তথ্য জানতে যোগাযোগ করুন।
            </p>
        </Section>
    );
};