"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

// HERO LOTTIE ANIMATION COMPONENT
const HeroLottieAnimation = () => {
    const [animationData, setAnimationData] = useState<object | null>(null);

    useEffect(() => {
        let isMounted = true;
        fetch("/hero-animation.json")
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
        <section
            id="home"
            className="relative pt-32 pb-24 text-white sm:pt-40"
        >
            <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
                <div>
                    {/* Headline */}
                    <h1 className="font-heading text-4xl font-bold leading-[1.60] tracking-tight sm:text-5xl">
                        <span className="block text-white">মাগুরার মাটিতে</span>
                        <span className="block text-secondary">আপনার স্বপ্নের ঠিকানা</span>
                    </h1>

                    {/* Supporting copy */}
                    <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                        নতুন যাত্রা, তবে ভিত মজবুত। মাগুরা বিল্ডার্স প্লট থেকে প্রকল্প —
                        প্রতিটি কাজে স্বচ্ছতা আর নির্ভরযোগ্যতা নিয়ে আমরা গড়ে তুলছি
                        মাগুরার প্রথম সারির আবাসন প্রকল্প।
                    </p>

                    {/* CTAs */}
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary-light"
                        >
                            চলমান প্রকল্প দেখুন
                            <span aria-hidden>→</span>
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                        >
                            কথা বলুন আমাদের সাথে
                        </a>
                    </div>

                </div>

                {/* Right side: 50% column, Lottie animation only */}
                <HeroLottieAnimation />
            </div>
        </section>
    );
};