"use client"

import { glassCard } from "@/lib/constants/style";
import {
    BOOKING_FLOORS as FLOORS,
    BOOKING_UNIT_KEYS as UNIT_KEYS,
    BOOKING_UNIT_LABELS as UNIT_LABELS,
} from "@/lib/constants/data";
import { Section } from "@/components/Section";

// Distinct accent color per unit key, used in the header label.
const UNIT_ACCENT_COLORS: Record<"A" | "B", string> = {
    A: "#EC4899",
    B: "#38BDF8",
};

// BOOKING STATUS COMPONENT
export const BookingStatus = () => {
    // Wider unit columns to comfortably fit the status text.
    const gridColsClass = "grid-cols-[100px_repeat(2,130px)] sm:grid-cols-[130px_repeat(2,150px)]";

    return (
        <Section id="booking-status" spacing="md" maxWidth="md">
            {/* Header */}
            <div className="text-center px-4 sm:px-0">
                <h2 className="font-heading text-xl font-semibold text-secondary sm:text-2xl md:text-3xl">
                    বন্ধু নীড় - ২
                </h2>
                <p className="mt-2 font-heading text-base font-semibold text-white sm:mt-3 sm:text-lg md:text-xl">
                    ফ্ল্যাট বুকিং স্ট্যাটাস
                </p>
                <p className="mt-2 text-xs text-white/70 sm:mt-3 sm:text-sm">
                    নিচের ব্লুপ্রিন্ট থেকে দেখে নিন কোন ফ্লোরের কোন ফ্ল্যাটটি বর্তমানে খালি আছে
                </p>
            </div>

            {/* Table */}
            <div className="mt-6 flex flex-col items-center gap-4 px-4 sm:flex-row sm:items-start sm:justify-center sm:gap-6 sm:px-0">
                {/* Blueprint table */}
                <div className={`mx-auto w-full max-w-full overflow-hidden sm:mx-0 sm:w-fit ${glassCard.base}`}>
                    <div className="custom-scrollbar overflow-x-auto">
                        {/* Column header */}
                        <div
                            className={`grid bg-primary-dark text-xs font-semibold sm:text-sm ${gridColsClass}`}
                        >
                            <div className="px-3 py-3.5 text-secondary uppercase tracking-wider sm:px-5 sm:py-4">
                                ফ্লোর
                            </div>
                            {UNIT_KEYS.map((u) => (
                                <div key={u} className="flex items-center justify-center gap-1.5 px-2 py-3.5 sm:px-3 sm:py-4">
                                    <span style={{ color: UNIT_ACCENT_COLORS[u] }} className="font-bold">
                                        {u}
                                    </span>
                                    <span className="text-white/40">-</span>
                                    <span className="text-secondary normal-case">{UNIT_LABELS[u]}</span>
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
                                <div className="whitespace-nowrap px-3 py-3 text-sm font-semibold text-white sm:px-5 sm:py-4 sm:text-base">
                                    {row.floor}
                                </div>
                                {UNIT_KEYS.map((u) => {
                                    const status = row.units[u];
                                    const isAvailable = status === 1;
                                    return (
                                        <div key={u} className="flex justify-center py-2.5 sm:py-3.5">
                                            <span
                                                className="flex items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] font-semibold sm:px-3 sm:py-2.5 sm:text-xs"
                                                style={{
                                                    background: isAvailable
                                                        ? "#E1BE68"
                                                        : "rgba(255,255,255,0.06)",
                                                    border: isAvailable
                                                        ? "1.5px solid #C69935"
                                                        : "1.5px solid rgba(255,255,255,0.15)",
                                                    color: isAvailable
                                                        ? "#083E26"
                                                        : "rgba(255,255,255,0.5)",
                                                }}
                                            >
                                                {isAvailable ? "খালি আছে" : "বিক্রয় হয়ে গেছে"}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <p className="mt-5 px-4 text-center text-[10px] text-white/50 sm:mt-6 sm:px-0 sm:text-[11px]">
                *স্ট্যাটাস প্রতিনিয়ত আপডেট করা হয়। সর্বশেষ তথ্য জানতে যোগাযোগ করুন।
            </p>
        </Section>
    );
};