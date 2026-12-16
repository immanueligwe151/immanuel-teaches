import { Faq } from "@/types/faqs";

import SectionHeading from "@/components/ui/section-heading";
import { DropdownArrow } from "@/components/ui/dropdown-arrow";

import { Suspense } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getFaqs(): Promise<Faq[]> {
    const response = await fetch(
        `${API_URL}/api/faqs`,
        {
            cache: "no-store"
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch FAQs");
    }

    return response.json();
}

async function FAQContent() {
    const faqs = await getFaqs();

    return (
        <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
                <details
                    key={faq.id}
                    className="group rounded-2xl border border-blue-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md open:border-brand-blue/60 open:shadow-md"
                >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-navy marker:hidden [&::-webkit-details-marker]:hidden">
                        <span className="leading-relaxed">
                            {faq.id}. {faq.question}
                        </span>

                        <DropdownArrow />
                    </summary>

                    <p className="mt-4 border-t border-blue-100 pt-4 text-sm leading-7 text-slate-600">
                        {faq.answer}
                    </p>
                </details>
            ))}
        </div>
    );
}

export default function FAQ() {
    return (
        <section
            id="faqs"
            className="scroll-mt-24 bg-brand-pale px-6 py-20"
        >
            <div className="mx-auto max-w-3xl">

                <SectionHeading
                    eyebrow="FAQs"
                    title="Frequently asked questions"
                    description="A few things you might want to know before getting started."
                    align="center"
                    bg="white"
                />

                <Suspense
                    fallback={
                        <div className="mt-10 text-center text-sm text-slate-500">
                            Loading FAQs...
                        </div>
                    }
                >
                    <FAQContent />
                </Suspense>

            </div>
        </section>
    );
}
