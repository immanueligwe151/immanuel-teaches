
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
                />

                <div className="space-y-4">

                    {faqs.map((faq) => (
                        <details
                            key={faq.question}
                            className="group rounded-xl border border-blue-200 bg-white p-5"
                        >
                            <summary className="cursor-pointer font-semibold text-brand-navy">
                                {faq.question}
                            </summary>

                            <p className="mt-4 leading-relaxed text-slate-600">
                                {faq.answer}
                            </p>
                        </details>
                    ))}

                </div>

            </div>
        </section>
    );
}
