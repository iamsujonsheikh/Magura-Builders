"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { PROJECT_PHOTOS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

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
        <Section id="projects" spacing="md" maxWidth="xl">
            {/* Header */}
            <div className="text-center">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-4xl">
                    চলমান প্রকল্প দেখুন
                </h2>
                <p className="mt-3 text-sm text-white/70">
                    সরেজমিনে তোলা সাম্প্রতিক ছবিতে দেখুন আমাদের নির্মাণকাজের অগ্রগতি
                </p>
            </div>

            {/* Photo grid */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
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
        </Section>
    );
};