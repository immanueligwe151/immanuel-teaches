"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
    { label: "About", href: "#about" },
    { label: "Subjects", href: "#subjects" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">

                <Link href="/" className="flex items-center">
                    <img
                        src="https://i.postimg.cc/8ctgFZ53/immanuel-teaches-logo-square-root.png"
                        alt="Immanuel Teaches logo"
                        className="h-10 w-auto max-w-[140px] object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="text-sm font-medium text-slate-700 hover:text-brand-blue"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop CTA */}
                <Link
                    href="#contact"
                    className="hidden rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy md:block"
                >
                    Enquire Now
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
                >
                    {menuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="border-t border-blue-100 bg-white px-6 py-5 md:hidden">
                    <div className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm font-medium text-slate-700 hover:text-brand-blue"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="#contact"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl bg-brand-blue px-5 py-3 text-center text-sm font-semibold text-white hover:bg-brand-navy"
                        >
                            Enquire Now
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
