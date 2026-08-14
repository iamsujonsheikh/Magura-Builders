"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const PROJECT_PHOTOS = [
    {
        src: "https://i.ibb.co.com/9kCzFN31/6.png",
        caption: "মূল স্ট্রাকচার — ৫ম তলা পর্যন্ত ঢালাই সম্পন্ন",
    },
    {
        src: "https://i.ibb.co.com/5x1XNx80/5.png",
        caption: "কলাম ও বিম রিইনফোর্সমেন্ট কাজ চলমান",
    },
    {
        src: "https://i.ibb.co.com/3YBdNnqw/4.png",
        caption: "সাইট থেকে সরেজমিনে পরিদর্শন",
    },
    {
        src: "https://i.ibb.co.com/sJkYRGmV/3.png",
        caption: "গ্রাউন্ড ফ্লোর প্লাস্টার কাজ",
    },
    {
        src: "https://i.ibb.co.com/JRZtSvpD/2.png",
        caption: "ফ্লোর অনুযায়ী নির্মাণ অগ্রগতি",
    },
    {
        src: "https://i.ibb.co.com/HD3fpCyR/before.png",
        caption: "নির্মাণ শ্রমিকদের কর্মব্যস্ততা",
    },
];

// ONGOING PROJECT COMPONENT
export const OnGoingProjects = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const isOpen = activeIndex !== null;

    const showPrev = () =>
        setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + PROJECT_PHOTOS.length) % PROJECT_PHOTOS.length
        );
    const showNext = () =>
        setActiveIndex((prev) =>
            prev === null ? null : (prev + 1) % PROJECT_PHOTOS.length
        );

    return (
        <section id="projects" className="relative z-10 px-6 py-16 sm:py-24">
            <div className="mx-auto w-full max-w-6xl">
                {/* Header */}
                <div className="text-center">
                    <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
                        চলমান প্রকল্প দেখুন
                    </h2>
                    <p className="mt-3 text-sm text-white/70">
                        সরেজমিনে তোলা সাম্প্রতিক ছবিতে দেখুন আমাদের নির্মাণকাজের অগ্রগতি
                    </p>
                </div>

                {/* Photo grid */}
                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {PROJECT_PHOTOS.map((photo, index) => (
                        <button
                            key={photo.src}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className={`group relative spect-4/3 overflow-hidden ${glassCard.base}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={photo.src}
                                alt={photo.caption}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-end bg-linear-to-t from-primary-dark/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <p className="text-xs font-medium text-white">{photo.caption}</p>
                            </div>
                            <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary-dark/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                                <Expand size={14} />
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {isOpen && activeIndex !== null && (
                <div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-primary-dark/95 px-4 backdrop-blur-sm"
                    onClick={() => setActiveIndex(null)}
                >
                    {/* Close */}
                    <button
                        type="button"
                        aria-label="বন্ধ করুন"
                        onClick={() => setActiveIndex(null)}
                        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                        <X size={20} />
                    </button>

                    {/* Prev */}
                    <button
                        type="button"
                        aria-label="আগের ছবি"
                        onClick={(e) => {
                            e.stopPropagation();
                            showPrev();
                        }}
                        className="absolute left-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    {/* Image + caption */}
                    <div
                        className="flex max-h-[85vh] w-full max-w-3xl flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={PROJECT_PHOTOS[activeIndex].src}
                            alt={PROJECT_PHOTOS[activeIndex].caption}
                            className="max-h-[70vh] w-full rounded-xl object-contain"
                        />
                        <p className="mt-4 text-center text-sm text-white/80">
                            {PROJECT_PHOTOS[activeIndex].caption}
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                            {activeIndex + 1} / {PROJECT_PHOTOS.length}
                        </p>
                    </div>

                    {/* Next */}
                    <button
                        type="button"
                        aria-label="পরের ছবি"
                        onClick={(e) => {
                            e.stopPropagation();
                            showNext();
                        }}
                        className="absolute right-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
                    >
                        <ChevronRight size={22} />
                    </button>
                </div>
            )}
        </section>
    );
};