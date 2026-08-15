"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BEFORE_AFTER_CONTENT } from "@/lib/constants/data";
import { Section } from "@/components/Section";

type BeforeAfterSliderProps = {
    beforeImage?: string;
    afterImage?: string;
    beforeLabel?: string;
    afterLabel?: string;
    title?: string;
    subtitle?: string;
    className?: string;
    initialPosition?: number;
};

// BEFORE AFTER SLIDER COMPONENT
export const BeforeAfterSlider = ({
    beforeImage = "/images/compare/before.webp",
    afterImage = "/images/compare/after.webp",
    beforeLabel = BEFORE_AFTER_CONTENT.beforeLabel,
    afterLabel = BEFORE_AFTER_CONTENT.afterLabel,
    title = BEFORE_AFTER_CONTENT.title,
    subtitle = BEFORE_AFTER_CONTENT.subtitle,
    className = "",
    initialPosition = 50,
}: BeforeAfterSliderProps) => {
    const [position, setPosition] = useState(initialPosition);
    const [dragging, setDragging] = useState(false);
    const [hintVisible, setHintVisible] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);

    const updatePosition = useCallback((clientX: number) => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setPosition(Math.min(100, Math.max(0, pct)));
    }, []);

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setDragging(true);
        setHintVisible(false);
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        updatePosition(e.clientX);
    };

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragging) return;
        updatePosition(e.clientX);
    };

    const onPointerUp = () => setDragging(false);

    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        setHintVisible(false);
        if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 3));
        if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 3));
        if (e.key === "Home") setPosition(0);
        if (e.key === "End") setPosition(100);
    };

    // gentle auto-nudge once, to hint interactivity, then settle back
    useEffect(() => {
        const t1 = setTimeout(() => setPosition(58), 500);
        const t2 = setTimeout(() => setPosition(42), 1000);
        const t3 = setTimeout(() => setPosition(50), 1500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, []);

    return (
        <Section spacing="md" maxWidth="full" className={className}>
            {(title || subtitle) && (
                <div className="mx-auto mb-6 max-w-2xl text-center">
                    {title && (
                        <h2 className="mb-3 font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
                            {title}
                        </h2>
                    )}
                    {subtitle && (
                        <p className="text-[15px] leading-7 text-white/70">
                            {subtitle}
                        </p>
                    )}
                </div>
            )}

            <div className="relative mx-auto max-w-4xl">
                {/* decorative glow */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute -inset-4 rounded-[28px] bg-linear-to-br from-[#dcb24f]/15 via-transparent to-[#146b4c]/15 blur-2xl"
                />

                <div
                    ref={containerRef}
                    className="relative aspect-4/3 w-full touch-none select-none overflow-hidden rounded-2xl border border-[#0f231a]/10 shadow-[0_25px_60px_-15px_rgba(11,46,32,0.35)] sm:aspect-16/10"
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerLeave={onPointerUp}
                >
                    {/* After image (base layer, full width) */}
                    <div className="absolute inset-0">
                        <Image
                            src={afterImage}
                            alt={afterLabel}
                            fill
                            sizes="(max-width: 1024px) 100vw, 900px"
                            className="pointer-events-none object-cover"
                            unoptimized
                            priority
                        />
                    </div>

                    {/* Before image (clipped layer) */}
                    <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                    >
                        <Image
                            src={beforeImage}
                            alt={beforeLabel}
                            fill
                            sizes="(max-width: 1024px) 100vw, 900px"
                            className="pointer-events-none object-cover"
                            unoptimized
                            priority
                        />
                    </div>

                    {/* subtle top gradient for label legibility */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-black/35 to-transparent" />

                    {/* Labels */}
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#0b2e20]/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#f3efe0] backdrop-blur-sm ring-1 ring-white/10">
                        {beforeLabel}
                    </span>
                    <span className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#dcb24f] to-[#c9962e] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0f231a] shadow-md">
                        {afterLabel}
                    </span>

                    {/* Divider line */}
                    <div
                        className="pointer-events-none absolute inset-y-0 w-0.75 bg-linear-to-b from-[#e8c877] via-[#dcb24f] to-[#8a6512] shadow-[0_0_12px_rgba(220,178,79,0.6)]"
                        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
                    />

                    {/* Drag hint */}
                    {hintVisible && (
                        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-2 text-xs font-medium text-[#f3efe0] backdrop-blur-sm animate-pulse">
                            ◀ টেনে তুলনা করুন ▶
                        </div>
                    )}

                    {/* Handle */}
                    <div
                        role="slider"
                        tabIndex={0}
                        aria-label="আগে ও পরের তুলনা স্লাইডার"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(position)}
                        onKeyDown={onKeyDown}
                        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-[#dcb24f] bg-[#0b2e20] shadow-[0_6px_20px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#dcb24f]/40"
                        style={{ left: `${position}%` }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#dcb24f"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="9 6 3 12 9 18" />
                            <polyline points="15 6 21 12 15 18" />
                        </svg>
                    </div>
                </div>

                {/* caption row */}
                <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                    <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#146b4c]" />
                        {beforeLabel}: নির্মাণ পর্যায়
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        {afterLabel}: সম্পূর্ণ প্রস্তুত
                    </span>
                </div>
            </div>
        </Section>
    );
};