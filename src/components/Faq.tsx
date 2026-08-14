"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const faqs = [
    {
        q: "প্রকল্পের বর্তমান অগ্রগতি কেমন?",
        a: "মাগুরা সদরে আমাদের প্রথম প্রকল্পের নির্মাণকাজ চলমান রয়েছে। ভিত্তি ও কাঠামোগত কাজ শুরু হয়ে গেছে এবং নির্ধারিত সময়সূচি অনুযায়ী এগিয়ে চলছে।",
    },
    {
        q: "ফ্ল্যাট বুকিং দিতে কী কী কাগজপত্র লাগবে?",
        a: "জাতীয় পরিচয়পত্র, পাসপোর্ট সাইজ ছবি এবং প্রাথমিক বুকিং মানি প্রয়োজন হবে। বিস্তারিত জানতে আমাদের অফিসে যোগাযোগ করুন বা কন্টাক্ট ফর্মের মাধ্যমে বার্তা পাঠান।",
    },
    {
        q: "পেমেন্ট কিস্তিতে পরিশোধ করা যাবে কি?",
        a: "হ্যাঁ, আমরা সহজ কিস্তি সুবিধা দিয়ে থাকি। বুকিং মানির পর নির্মাণকাজের অগ্রগতি অনুযায়ী কিস্তি পরিশোধের সুযোগ রয়েছে।",
    },
    {
        q: "পার্কিং ও নিরাপত্তা ব্যবস্থা কেমন থাকবে?",
        a: "প্রতিটি ভবনে পর্যাপ্ত পার্কিং সুব্যবস্থা, ২৪/৭ সিসি ক্যামেরা নজরদারি এবং জেনারেটর ব্যাকআপ থাকবে।",
    },
    {
        q: "প্রকল্প হস্তান্তরের সম্ভাব্য সময়কাল কত?",
        a: "নির্মাণকাজের ধরন ও অবস্থান অনুযায়ী সময়কাল ভিন্ন হতে পারে। নির্দিষ্ট প্রকল্পের সম্ভাব্য হস্তান্তর তারিখ জানতে আমাদের সাথে সরাসরি যোগাযোগ করুন।",
    },
];

// FAQ COMPONENT
export const Faq = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    function toggle(index: number) {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section id="faq" className="relative z-10 px-6 py-20 sm:py-28">
            <div className="mx-auto w-full max-w-3xl">
                {/* Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                        সাধারণ কিছু প্রশ্ন ও   <span className="text-secondary">উত্তর</span>
                    </h2>
                    <p className="mt-4 text-base leading-7 text-white/70">
                        আপনার মনে যেসব প্রশ্ন ঘুরপাক খাচ্ছে, তার উত্তর হয়তো নিচেই আছে।
                        না পেলে সরাসরি আমাদের সাথে যোগাযোগ করুন।
                    </p>
                </div>

                {/* Accordion */}
                <div className="mt-12 flex flex-col gap-4">
                    {faqs.map((faq, index) => {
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
            </div>
        </section>
    );
};