import Link from "next/link";

const navigation = [
    { label: "About", href: "#about" },
    { label: "Subjects", href: "#subjects" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQs", href: "#faq" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:gap-8">
                <Link href="/" className="flex items-center">
                    <img
                        src="https://i.postimg.cc/8ctgFZ53/immanuel-teaches-logo-square-root.png"
                        alt="Immanuel Teaches logo with square root sign"
                        className="h-10 w-auto max-w-[160px] object-contain"
                    />
                </Link>

                <div className="flex items-center gap-4 md:gap-8">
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

                <Link
                    href="#contact"
                    className="rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy"
                >
                    Enquire Now
                </Link>

            </nav>

        </header>
    );
};