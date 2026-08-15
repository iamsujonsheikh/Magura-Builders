"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { NAV_ITEMS } from "@/lib/constants/data";

// NAVBAR COMPONENT
export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
            <div className="relative w-full max-w-4xl">
                <nav className="w-full rounded-full border border-white/15 bg-white/10 shadow-lg shadow-primary-dark/10 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
                        {/* Logo — mobile only (left corner) */}
                        <Link href="#home" className="flex shrink-0 items-center md:hidden">
                            <Image
                                src="/logo.png"
                                alt={`${SITE.name} লোগো`}
                                width={36}
                                height={36}
                                className="h-9 w-9 rounded-full border-2 border-white object-cover"
                                priority
                            />
                        </Link>

                        {/* Logo + name — desktop (left, together) */}
                        <Link href="#home" className="hidden shrink-0 items-center gap-2 md:flex">
                            <Image
                                src="/logo.png"
                                alt={`${SITE.name} লোগো`}
                                width={36}
                                height={36}
                                className="h-9 w-9 rounded-full border-2 border-white object-cover"
                                priority
                            />
                            <span className="font-heading text-lg font-semibold tracking-tight text-secondary-light">
                                {SITE.name}
                            </span>
                        </Link>

                        {/* Brand name — mobile only (centered) */}
                        <span className="flex-1 text-center font-heading text-base font-semibold tracking-tight text-secondary-light md:hidden">
                            {SITE.name}
                        </span>

                        <ul className="hidden items-center gap-1 md:flex">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="#contact"
                            className="hidden shrink-0 rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary-light md:block"
                        >
                            যোগাযোগ করুন
                        </Link>

                        {/* Hamburger — mobile only (right corner); icon changes only, navbar itself never resizes */}
                        <button
                            type="button"
                            aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                            aria-expanded={isOpen}
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </nav>

                {/* Dropdown menu — floats below as its own overlay, never touches/resizes the pill nav above */}
                <div
                    className={`absolute inset-x-0 top-full overflow-hidden rounded-3xl transition-[max-height,opacity] duration-300 ease-in-out md:hidden ${isOpen
                        ? "mt-2 max-h-96 border border-white/10 bg-primary-dark opacity-100 shadow-lg shadow-primary/20"
                        : "pointer-events-none max-h-0 opacity-0"
                        }`}
                >
                    <ul className="flex flex-col gap-1 px-4 pb-4 pt-3">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block rounded-full px-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li className="pt-1">
                            <Link
                                href="#contact"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-full bg-secondary px-4 py-2.5 text-center text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-secondary-light"
                            >
                                যোগাযোগ করুন
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};