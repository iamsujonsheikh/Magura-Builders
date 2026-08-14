"use client"

import { useState, useMemo } from "react";
import { Check, X, Building2, KeyRound, Ban } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

type UnitStatus = Record<"A" | "B" | "C" | "D" | "E" | "F" | "G", 0 | 1>;

const FLOORS: { floor: string; units: UnitStatus }[] = [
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

const UNIT_KEYS: (keyof UnitStatus)[] = ["A", "B", "C", "D", "E", "F", "G"];

const FILTERS: { id: "all" | "available" | "sold"; label: string; icon: typeof Building2 }[] = [
    { id: "all", label: "সব ইউনিট", icon: Building2 },
    { id: "available", label: "খালি আছে", icon: KeyRound },
    { id: "sold", label: "বিক্রি হয়েছে", icon: Ban },
];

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

    return (
        <section id="booking-status" className="relative z-10 px-6 py-16 sm:py-24">
            <div className="mx-auto w-full max-w-5xl">
                {/* Header */}
                <div className="text-center">
                    <h2 className="font-heading text-3xl font-bold text-secondary sm:text-5xl">
                        মারিয়ামস টাওয়ার
                    </h2>
                    <p className="mt-3 font-heading text-xl font-semibold text-white sm:text-2xl">
                        ফ্ল্যাট বুকিং স্ট্যাটাস
                    </p>
                    <p className="mt-3 text-sm text-white/70">
                        নিচের ব্লুপ্রিন্ট থেকে দেখে নিন কোন ফ্লোরের কোন ফ্ল্যাটটি বর্তমানে খালি আছে
                    </p>
                </div>

                {/* Filter segmented control */}
                <div className="mt-8 flex justify-center">
                    <div className="inline-flex gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
                        {FILTERS.map(({ id, label, icon: Icon }) => {
                            const active = filter === id;
                            return (
                                <button
                                    key={id}
                                    onClick={() => setFilter(id)}
                                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${active
                                        ? "bg-secondary text-primary-dark shadow-sm"
                                        : "text-white/70 hover:text-white"
                                        }`}
                                >
                                    <Icon size={14} />
                                    {label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Availability summary — above the table */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
                    <span className="text-white/70">
                        <span className="font-bold text-emerald-400">{totalAvailable}</span>{" "}
                        মোট খালি আছে
                    </span>
                    <span className="text-white/70">
                        <span className="font-bold text-secondary">{totalSold}</span>{" "}
                        মোট বিক্রি হয়েছে
                    </span>
                </div>

                {/* Blueprint table */}
                <div className={`mt-10 overflow-hidden ${glassCard.base}`}>
                    {/* Column header */}
                    <div
                        className="grid bg-primary-dark text-xs font-semibold uppercase tracking-wider text-secondary"
                        style={{ gridTemplateColumns: "110px repeat(7, 1fr)" }}
                    >
                        <div className="px-4 py-3">ফ্লোর</div>
                        {UNIT_KEYS.map((u) => (
                            <div key={u} className="px-2 py-3 text-center">
                                Unit {u}
                            </div>
                        ))}
                    </div>

                    {/* Rows */}
                    {FLOORS.map((row, ri) => (
                        <div
                            key={row.floor}
                            className="grid items-center border-t border-white/10"
                            style={{
                                gridTemplateColumns: "110px repeat(7, 1fr)",
                                background: ri % 2 === 0 ? "transparent" : "rgba(255,255,255,0.03)",
                            }}
                        >
                            <div className="px-4 py-3 text-sm font-semibold text-white">
                                {row.floor} তলা
                            </div>
                            {UNIT_KEYS.map((u) => {
                                const status = row.units[u];
                                const isAvailable = status === 1;
                                const dim = !matches(status);
                                const cellId = `${row.floor}-${u}`;
                                return (
                                    <div key={u} className="flex justify-center py-2.5">
                                        <button
                                            onMouseEnter={() => setHovered(cellId)}
                                            onMouseLeave={() => setHovered(null)}
                                            className="relative flex items-center justify-center rounded-lg transition-all duration-200"
                                            style={{
                                                width: 34,
                                                height: 34,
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
                                                <Check size={15} strokeWidth={3} color="#083E26" />
                                            ) : (
                                                <X size={15} strokeWidth={2.5} color="rgba(255,255,255,0.4)" />
                                            )}
                                            {hovered === cellId && !dim && (
                                                <div
                                                    className="absolute -top-8 whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-medium"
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

                <p className="mt-6 text-center text-[11px] text-white/50">
                    *স্ট্যাটাস প্রতিনিয়ত আপডেট করা হয়। সর্বশেষ তথ্য জানতে যোগাযোগ করুন।
                </p>
            </div>
        </section>
    );
};