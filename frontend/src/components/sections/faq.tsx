
import SectionHeading from "@/components/ui/section-heading";

const faqs = [
    {
        question: "What subjects do you teach?",
        answer:
            "I offer tutoring in Mathematics, Computer Science and Science.",
    },
    {
        question: "What academic levels do you cover?",
        answer:
            "Tutoring is available for KS3, GCSE and A-Level students.",
    },
    {
        question: "How do I arrange a tutoring session?",
        answer:
            "Submit an enquiry using the contact form and I will get back to you.",
    },
];

export default function FAQ() {
    return (
        <section
            id="faq"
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

                <div className="mt-10 space-y-4">

                    {faqs.map((faq) => (
                        <details
                            key={faq.question}
                            className="group rounded-2xl border border-blue-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md open:border-brand-blue/60 open:shadow-md"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-navy marker:hidden [&::-webkit-details-marker]:hidden">
                                <span className="leading-relaxed">
                                    {faq.question}
                                </span>

                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue transition-transform duration-300 group-open:rotate-180">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </span>
                            </summary>

                            <p className="mt-4 border-t border-blue-100 pt-4 text-sm leading-7 text-slate-600">
                                {faq.answer}
                            </p>
                        </details>
                    ))}

                </div>

            </div>
        </section>
    );
}
