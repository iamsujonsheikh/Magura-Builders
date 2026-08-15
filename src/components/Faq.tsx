"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { FAQS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// FAQ COMPONENT
export const Faq = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    function toggle(index: number) {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <Section id="faq" spacing="lg" maxWidth="sm">
            {/* Heading */}
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    সাধারণ কিছু প্রশ্ন ও   <span className="text-secondary">উত্তর</span>
                </h2>
                <p className="mt-3 text-base leading-7 text-white/70">
                    আপনার মনে যেসব প্রশ্ন ঘুরপাক খাচ্ছে, তার উত্তর হয়তো নিচেই আছে।
                    না পেলে সরাসরি আমাদের সাথে যোগাযোগ করুন।
                </p>
            </div>

            {/* Accordion */}
            <div className="mt-12 flex flex-col gap-4">
                {FAQS.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div
                            key={faq.q}
                            className={`overflow-hidden ${glassCard.base}`}
                        >
                            <button
                                type="button"
                                onClick={() => toggle(index)}
                                aria-expanded={isOpen}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                            >
                                <span className="font-heading text-sm font-semibold text-white sm:text-base">
                                    {faq.q}
                                </span>
                                <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary ring-1 ring-secondary/40 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                        }`}
                                >
                                    <ChevronDown className="h-4 w-4" />
                                </span>
                            </button>
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-5 pb-5 text-sm leading-6 text-white/70 sm:px-6">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};