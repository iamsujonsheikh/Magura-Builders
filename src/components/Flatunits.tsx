"use client";

import { BedDouble, Bath, DoorOpen, UtensilsCrossed, Sofa, ChefHat } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const UNITS = [
    {
        id: "A",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        size: "১৩৯৮ SFT (Gross)",
        available: true,
        availableCount: 1,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৩টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
        ],
    },
    {
        id: "B",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        size: "১৩৮০ SFT (Gross)",
        available: false,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৩টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
        ],
    },
    {
        id: "C",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        size: "১৫৯০ SFT (Gross)",
        available: false,
        details: [
            { icon: BedDouble, label: "বেডরুম", value: "৩টি" },
            { icon: Bath, label: "বাথরুম", value: "৩টি" },
            { icon: DoorOpen, label: "বারান্দা", value: "৪টি" },
            { icon: UtensilsCrossed, label: "ডাইনিং", value: "১টি" },
            { icon: Sofa, label: "লিভিং", value: "১টি" },
            { icon: ChefHat, label: "কিচেন", value: "১টি" },
        ],
    },
];

// FLAT UNITS COMPONENT
export const FlatUnits = () => {
    return (
        <section id="flat-units" className="relative z-10 px-6 py-16 sm:py-24">
            <div className="mx-auto w-full max-w-6xl">
                {/* Header */}
                <div className="text-center">
                    <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
                        ফ্ল্যাট সাইজ ও বিস্তারিত
                    </h2>
                    <p className="mt-3 text-sm text-white/70">
                        আমাদের প্রতিটি ফ্ল্যাট আধুনিক এবং খোলামেলা ডিজাইনে তৈরি।
                    </p>
                </div>

                {/* Cards grid */}
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {UNITS.map((unit) => (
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

                                {/* Details list */}
                                <ul className="mt-4 flex flex-col gap-2.5">
                                    {unit.details.map(({ icon: Icon, label, value }) => (
                                        <li
                                            key={label}
                                            className="flex items-center justify-between text-sm text-white/80"
                                        >
                                            <span className="flex items-center gap-2">
                                                <Icon size={15} className="text-secondary" />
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
            </div>
        </section>
    );
};