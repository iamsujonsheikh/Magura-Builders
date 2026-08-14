"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, CheckCircle2, PhoneCall } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const contactInfo = [
    { icon: MapPin, label: "ঠিকানা", value: "মাগুরা সদর, মাগুরা" },
    { icon: Phone, label: "ফোন", value: "+880 1715-368881" },
    { icon: Clock, label: "অফিস সময়", value: "শনি – বৃহস্পতি, সকাল ৯টা – সন্ধ্যা ৬টা" },
];

// CONTACT COMPONENT
export const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="relative z-10 px-6 py-20 sm:py-28">
            <div className="mx-auto w-full max-w-6xl">
                {/* Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                        আমাদের সাথে <span className="text-secondary">যোগাযোগ করুন</span>
                    </h2>
                    <p className="mt-4 text-base leading-7 text-white/70">
                        আপনার প্রশ্ন বা প্রকল্প নিয়ে জানতে চান ? নিচের ফর্মটি পূরণ করুন অথবা
                        সরাসরি আমাদের সাথে যোগাযোগ করুন।
                    </p>
                </div>

                {/* Quick contact info — 3 card grid */}
                <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
                    {contactInfo.map(({ icon: Icon, label, value }) => (
                        <div
                            key={label}
                            className={`flex flex-col items-center gap-2 p-5 text-center ${glassCard.base} ${glassCard.hover}`}
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/20 text-secondary ring-1 ring-secondary/40">
                                <Icon className="h-5 w-5" />
                            </div>
                            <p className="text-xs text-white/50">{label}</p>
                            <p className="text-sm font-medium text-white/90">{value}</p>
                        </div>
                    ))}
                </div>

                {/* Content grid */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
                    {/* Form */}
                    <div className={`p-6 sm:p-8 ${glassCard.base}`}>
                        {submitted ? (
                            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/20 text-secondary ring-1 ring-secondary/40">
                                    <CheckCircle2 className="h-7 w-7" />
                                </div>
                                <p className="font-heading text-lg font-semibold text-white">
                                    ধন্যবাদ!
                                </p>
                                <p className="max-w-sm text-sm leading-6 text-white/70">
                                    আপনার বার্তা পেয়েছি। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="name" className="text-sm font-medium text-white/80">
                                            নাম
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            placeholder="আপনার নাম"
                                            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-secondary/50 focus:bg-white/10"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-white/80">
                                            ফোন নম্বর
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            placeholder="০১xxx-xxxxxx"
                                            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-secondary/50 focus:bg-white/10"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label htmlFor="message" className="text-sm font-medium text-white/80">
                                        বার্তা
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        placeholder="আপনার প্রয়োজন সম্পর্কে লিখুন..."
                                        className="resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-secondary/50 focus:bg-white/10"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary-light"
                                >
                                    বার্তা পাঠান
                                    <span aria-hidden>→</span>
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Direct call CTA + map */}
                    <div className="flex flex-col gap-6">
                        <a
                            href="tel:+8801715368881"
                            className={`flex items-center gap-4 p-6 transition-colors ${glassCard.base} ${glassCard.hover}`}
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-dark shadow-sm">
                                <PhoneCall className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-heading text-sm font-semibold text-white">
                                    এখনই কল করুন
                                </p>
                                <p className="mt-0.5 text-sm text-white/70">
                                    +880 1715-368881
                                </p>
                            </div>
                        </a>

                        {/* Map placeholder */}
                        <div className={`relative flex h-48 items-center justify-center overflow-hidden ${glassCard.base}`}>
                            <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />
                            <div className="relative flex flex-col items-center gap-2 text-center">
                                <MapPin className="h-6 w-6 text-secondary" />
                                <p className="text-sm text-white/70">মাগুরা সদর, মাগুরা</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};