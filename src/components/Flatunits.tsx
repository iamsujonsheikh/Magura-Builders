"use client";

import { glassCard } from "@/lib/constants/style";
import { FLAT_UNITS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// FLAT UNITS COMPONENT
export const FlatUnits = () => {
    return (
        <Section id="flat-units" spacing="md" maxWidth="xl">
            {/* Header */}
            <div className="text-center">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    ফ্ল্যাট সাইজ ও বিস্তারিত
                </h2>
                <p className="mt-3 text-sm text-white/70">
                    আমাদের প্রতিটি ফ্ল্যাট আধুনিক এবং খোলামেলা ডিজাইনে তৈরি।
                </p>
            </div>

            {/* Cards grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {FLAT_UNITS.map((unit) => (
                    <div
                        key={unit.id}
                        className={`flex flex-col overflow-hidden shadow-xl shadow-primary-dark/10 transition-transform hover:-translate-y-1 ${glassCard.base} ${glassCard.hover}`}
                    >
                        {/* Image */}
                        <div className="relative h-44 w-full overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={unit.image}
                                alt={`ইউনিট ${unit.id}`}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                            {/* Title row */}
                            <div className="flex items-start justify-between">
                                <h3 className="font-heading text-lg font-bold text-white">
                                    ইউনিট {unit.id}
                                </h3>
                                <span className="whitespace-nowrap rounded-full bg-secondary/20 px-2.5 py-1 text-[11px] font-semibold text-secondary ring-1 ring-secondary/40">
                                    {unit.size}
                                </span>
                            </div>

                            {/* Availability */}
                            <div className="mt-1.5">
                                <span
                                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${unit.available ? "text-emerald-400" : "text-red-400"
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-1.5 w-1.5 rounded-full ${unit.available ? "bg-emerald-400" : "bg-red-400"
                                            }`}
                                    />
                                    {unit.available
                                        ? `${unit.availableCount} Available`
                                        : "Sold Out"}
                                </span>
                            </div>

                            {/* Details grid (2 columns, compressed height, with divider) */}
                            <ul className="relative mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/15" />
                                {unit.details.map(({ icon: Icon, label, value }) => (
                                    <li
                                        key={label}
                                        className="flex items-center justify-between gap-2 text-sm text-white/80"
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <Icon size={15} className="shrink-0 text-secondary" />
                                            {label}:
                                        </span>
                                        <span className="font-medium text-white">{value}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Price */}
                            <div className="mt-4 border-t border-dashed border-white/10 pt-4 text-center text-sm">
                                <span className="font-semibold text-white">মোট মূল্য: </span>
                                <span className="text-secondary">আলোচনা সাপেক্ষে</span>
                            </div>

                            {/* CTA */}
                            <a
                                href="#contact"
                                className="mt-4 block rounded-lg border border-white/30 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};