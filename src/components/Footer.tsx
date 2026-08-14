import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const navItems = [
    { label: "হোম", href: "#home" },
    { label: "আমাদের সম্পর্কে", href: "#about" },
    { label: "প্রজেক্ট", href: "#projects" },
    { label: "সার্ভিস", href: "#services" },
    { label: "যোগাযোগ", href: "#contact" },
];

const contactInfo = [
    { icon: MapPin, text: "মাগুরা সদর, মাগুরা" },
    { icon: Phone, text: "+880 1715-368881" },
    { icon: Mail, text: "magurabuilders@gmail.com" },
];

// FOOTER COMPONENT
export const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="relative z-10 mt-20 px-6 pb-8">
            <div className={`mx-auto w-full max-w-6xl p-8 sm:p-10 ${glassCard.base}`}>
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <Link href="#home" className="flex items-center gap-2">
                            <Image
                                src="/logo.png"
                                alt="মাগুরা বিল্ডার্স লোগো"
                                width={36}
                                height={36}
                                className="h-9 w-9 rounded-full object-cover"
                            />
                            <span className="font-heading text-lg font-semibold tracking-tight text-white">
                                মাগুরা বিল্ডার্স
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
                            মাগুরার প্রথম সারির আবাসন প্রকল্প — স্বচ্ছতা আর নির্ভরযোগ্যতা নিয়ে
                            আমরা গড়ে তুলছি আপনার স্বপ্নের ঠিকানা।
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-heading text-sm font-semibold text-secondary">
                            কুইক লিংক
                        </h4>
                        <ul className="mt-4 flex flex-col gap-2">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-white/70 transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-sm font-semibold text-secondary">
                            যোগাযোগ
                        </h4>
                        <ul className="mt-4 flex flex-col gap-3">
                            {contactInfo.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-start gap-2 text-sm text-white/70">
                                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="mt-10 border-t border-white/10 pt-6">
                    <p className="text-center text-xs text-white/50">
                        &copy; {year} মাগুরা বিল্ডার্স। সর্বস্বত্ব সংরক্ষিত।
                    </p>
                </div>
            </div>
        </footer >
    );
};