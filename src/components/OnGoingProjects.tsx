"use client";

import { PROJECT_PHOTOS } from "@/lib/constants/data";
import { glassCard } from "@/lib/constants/style";
import { Section } from "@/components/Section";

// ONGOING PROJECT COMPONENT
export const OnGoingProjects = () => {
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
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PROJECT_PHOTOS.map((photo) => (
                    <div
                        key={photo.src}
                        className={`group relative aspect-4/3 overflow-hidden ${glassCard.base}`}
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
                    </div>
                ))}
            </div>
        </Section>
    );
};