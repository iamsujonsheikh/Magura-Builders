"use client";

import { Landmark, Users, Percent, CheckCircle2 } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const PLANS = [
    {
        id: "govt",
        icon: Landmark,
        title: "সরকারি চাকরিজীবী",
        subtitle: "Government Job Holder",
        rate: "৪%",
        highlight: true,
        features: [
            "স্বল্প সুদে দীর্ঘমেয়াদী কিস্তি সুবিধা",
            "সহজ ডকুমেন্টেশন প্রক্রিয়া",
            "অগ্রাধিকার ভিত্তিতে বুকিং কনফার্মেশন",
            "নমনীয় কিস্তি পরিশোধের সময়সূচি",
        ],
    },
    {
        id: "general",
        icon: Users,
        title: "সাধারণ ক্রেতা",
        subtitle: "General Buyer",
        rate: "৯%",
        highlight: false,
        features: [
            "সবার জন্য উন্মুক্ত কিস্তি সুবিধা",
            "সহজ শর্তে ঋণ প্রাপ্তির সুযোগ",
            "স্বচ্ছ ও ঝামেলাবিহীন প্রক্রিয়া",
            "নির্ধারিত সময়সূচি অনুযায়ী পরিশোধ",
        ],
    },
];

// LOAN-INTEREST COMPONENT
export const LoanInterest = () => {
    return (
        <section id="loan-interest" className="relative z-10 px-6 py-16 sm:py-24">
            <div className="mx-auto w-full max-w-5xl">
                {/* Header */}
                <div className="text-center">
                    <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
                        কিস্তিতে সুদের হার
                    </h2>
                    <p className="mt-3 text-sm text-white/70">
                        আপনার পেশা অনুযায়ী পান সহজ শর্তে কিস্তিতে ফ্ল্যাট কেনার সুবিধা
                    </p>
                </div>

                {/* Plans grid */}
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {PLANS.map((plan) => {
                        const Icon = plan.icon;
                        return (
                            <div
                                key={plan.id}
                                className={
                                    plan.highlight
                                        ? "relative flex flex-col overflow-hidden rounded-2xl border border-secondary/30 bg-linear-to-br from-primary to-primary-light p-7 shadow-xl shadow-primary-dark/20 sm:p-8"
                                        : `relative flex flex-col overflow-hidden p-7 shadow-xl shadow-primary-dark/10 transition-transform hover:-translate-y-1 sm:p-8 ${glassCard.base} ${glassCard.hover}`
                                }
                            >
                                {plan.highlight && (
                                    <span className="absolute right-5 top-5 rounded-full bg-secondary-light px-2.5 py-1 text-[10px] font-semibold text-primary-dark">
                                        সর্বোচ্চ সুবিধা
                                    </span>
                                )}

                                {/* Icon */}
                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-full ${plan.highlight ? "bg-white/15" : "bg-secondary/20 ring-1 ring-secondary/40"
                                        }`}
                                >
                                    <Icon
                                        size={22}
                                        className={plan.highlight ? "text-secondary-light" : "text-secondary"}
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="mt-5 font-heading text-lg font-bold text-white">
                                    {plan.title}
                                </h3>
                                <p className="mt-0.5 text-xs text-white/60">{plan.subtitle}</p>

                                {/* Rate */}
                                <div className="mt-6 flex items-baseline gap-2">
                                    <span
                                        className={`font-heading text-5xl font-bold ${plan.highlight ? "text-secondary-light" : "text-secondary"
                                            }`}
                                    >
                                        {plan.rate}
                                    </span>
                                    <span className="text-sm font-medium text-white/70">
                                        সুদের হার (বার্ষিক)
                                    </span>
                                </div>

                                {/* Divider */}
                                <div className="my-6 border-t border-dashed border-white/15" />

                                {/* Features */}
                                <ul className="flex flex-1 flex-col gap-3">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2.5 text-sm text-white/85"
                                        >
                                            <CheckCircle2
                                                size={16}
                                                className={`mt-0.5 shrink-0 ${plan.highlight ? "text-secondary-light" : "text-emerald-400"
                                                    }`}
                                            />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <a
                                    href="#contact"
                                    className={
                                        plan.highlight
                                            ? "mt-7 block rounded-full bg-secondary-light py-3 text-center text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary"
                                            : "mt-7 block rounded-full border border-white/30 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
                                    }
                                >
                                    বিস্তারিত জানুন
                                </a>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-8 text-center text-[11px] text-white/50">
                    *সুদের হার ব্যাংক নীতিমালা অনুযায়ী পরিবর্তনযোগ্য। বিস্তারিত জানতে আমাদের সাথে যোগাযোগ করুন।
                </p>
            </div>
        </section>
    );
};