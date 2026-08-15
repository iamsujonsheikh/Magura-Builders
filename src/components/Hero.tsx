"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";
import { HERO_CONTENT } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// HERO LOTTIE ANIMATION COMPONENT
const HeroLottieAnimation = () => {
    const [animationData, setAnimationData] = useState<object | null>(null);

    useEffect(() => {
        let isMounted = true;
        fetch("/images/hero-animation.json")
            .then((res) => res.json())
            .then((data) => {
                if (isMounted) setAnimationData(data);
            })
            .catch(() => {
                if (isMounted) setAnimationData(null);
            });
        return () => {
            isMounted = false;
        };
    }, []);

    if (!animationData) return null;

    return (
        <Lottie
            animationData={animationData}
            loop
            autoplay
            className="h-auto w-full"
        />
    );
};

// HERO COMPONENT
export const Hero = () => {
    return (
        <Section
            id="home"
            spacing="none"
            maxWidth="xl"
            className="pt-28 pb-18 text-white sm:pt-40"
            containerClassName="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
        >
            <div>
                {/* Headline */}
                <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                    <span className="block text-white">{HERO_CONTENT.titleTop}</span>
                    <span className="block text-secondary">{HERO_CONTENT.titleBottom}</span>
                </h1>

                {/* Supporting copy */}
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                    {HERO_CONTENT.subtitle}
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary-light"
                    >
                        {HERO_CONTENT.ctaPrimary}
                        <span aria-hidden>→</span>
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                        {HERO_CONTENT.ctaSecondary}
                    </a>
                </div>

            </div>

            {/* Right side: 50% column, Lottie animation only */}
            <HeroLottieAnimation />
        </Section>
    );
};