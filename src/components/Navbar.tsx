"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
    { label: "হোম", href: "#home" },
    { label: "আমাদের সম্পর্কে", href: "#about" },
    { label: "প্রজেক্ট", href: "#projects" },
    { label: "সার্ভিস", href: "#services" },
    { label: "যোগাযোগ", href: "#contact" },
];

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
            <nav className="w-full max-w-4xl rounded-full bg-transparent md:border md:border-white/15 md:bg-white/10 md:shadow-lg md:shadow-primary-dark/10 md:backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
                    <Link href="#home" className="flex shrink-0 items-center gap-2">
                        <Image
                            src="/logo.png"
                            alt="মাগুরা বিল্ডার্স লোগো"
                            width={36}
                            height={36}
                            className="h-9 w-9 rounded-full object-cover"
                            priority
                        />
                        <span className="hidden font-heading text-lg font-semibold tracking-tight text-white sm:block">
                            মাগুরা বিল্ডার্স
                        </span>
                    </Link>

                    <ul className="hidden items-center gap-1 md:flex">
                        {navItems.map((item) => (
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

                    <button
                        type="button"
                        aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                <div
                    className={`overflow-hidden rounded-3xl transition-[max-height,opacity] duration-300 ease-in-out md:hidden ${isOpen
                        ? "mt-2 max-h-96 border border-white/10 bg-primary-dark/95 opacity-100 shadow-lg shadow-primary/20 backdrop-blur-xl"
                        : "max-h-0 opacity-0"
                        }`}
                >
                    <ul className="flex flex-col gap-1 px-4 pb-4 pt-3">
                        {navItems.map((item) => (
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
            </nav>
        </header>
    );
};