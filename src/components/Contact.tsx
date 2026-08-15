"use client";

import Image from "next/image";
import { PhoneCall, Mail, MapPin, Clock } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { SITE } from "@/lib/constants/site";
import { Section } from "@/components/Section";

const directContacts = [
    {
        icon: PhoneCall,
        title: "এখনই কল করুন",
        value: SITE.phone,
        href: `tel:${SITE.phoneHref}`,
    },
    {
        icon: Mail,
        title: "ইমেইল করুন",
        value: SITE.email,
        href: `mailto:${SITE.email}`,
    },
];

const whatsappContact = {
    title: "WhatsApp-এ বার্তা দিন",
    value: SITE.phone,
    href: `https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(
        "আসসালামু আলাইকুম। মারিয়ামস টাওয়ার সম্পর্কে কিছু জানতে চাই।"
    )}`,
};

const facebookContact = {
    title: "ফেসবুক পেজ",
    value: "facebook.com/magurabuilders",
    href: "https://www.facebook.com/magurabuilders/",
};

// CONTACT COMPONENT
export const Contact = () => {
    return (
        <Section id="contact" spacing="lg" maxWidth="xl">
            {/* Heading */}
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    আমাদের সাথে <span className="text-secondary">যোগাযোগ করুন</span>
                </h2>
                <p className="mt-3 text-base leading-7 text-white/70">
                    কল, WhatsApp, ইমেইল অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন।
                </p>
            </div>

            {/* Direct contact options + map */}
            <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
                {/* Direct contact cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <a
                        href={directContacts[0].href}
                        className={`flex items-center gap-4 p-6 transition-colors ${glassCard.base} ${glassCard.hover}`}
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-dark shadow-sm">
                            <PhoneCall className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-heading text-sm font-semibold text-white">
                                {directContacts[0].title}
                            </p>
                            <p className="mt-0.5 truncate text-sm text-white/70">
                                {directContacts[0].value}
                            </p>
                        </div>
                    </a>

                    <a
                        href={whatsappContact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-4 p-6 transition-colors ${glassCard.base} ${glassCard.hover}`}
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                            <Image src="/images/whatsapp.png" alt="WhatsApp" width={24} height={24} className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-heading text-sm font-semibold text-white">
                                {whatsappContact.title}
                            </p>
                            <p className="mt-0.5 truncate text-sm text-white/70">
                                {whatsappContact.value}
                            </p>
                        </div>
                    </a>

                    <a
                        href={directContacts[1].href}
                        className={`flex items-center gap-4 p-6 transition-colors ${glassCard.base} ${glassCard.hover}`}
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-dark shadow-sm">
                            <Mail className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-heading text-sm font-semibold text-white">
                                {directContacts[1].title}
                            </p>
                            <p className="mt-0.5 truncate text-sm text-white/70">
                                {directContacts[1].value}
                            </p>
                        </div>
                    </a>

                    <a
                        href={facebookContact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-4 p-6 transition-colors ${glassCard.base} ${glassCard.hover}`}
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                            <Image src="/images/facebook.png" alt="Facebook" width={22} height={22} className="h-5.5 w-5.5" />
                        </div>
                        <div className="min-w-0">
                            <p className="font-heading text-sm font-semibold text-white">
                                {facebookContact.title}
                            </p>
                            <p className="mt-0.5 truncate text-sm text-white/70">
                                {facebookContact.value}
                            </p>
                        </div>
                    </a>
                </div>

                {/* Map placeholder */}
                <div className={`relative flex min-h-52 items-center justify-center overflow-hidden p-6 lg:h-auto ${glassCard.base}`}>
                    <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />
                    <div className="relative flex flex-col items-center gap-2 text-center">
                        <MapPin className="h-6 w-6 text-secondary" />
                        <p className="text-sm text-white/70">{SITE.address}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-white/50">
                            <Clock className="h-3.5 w-3.5" />
                            {SITE.officeHours}
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
};