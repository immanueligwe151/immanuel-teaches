
import Link from "next/link";
import SectionHeading from "@/components/ui/section-heading";

const options = [
    {
        name: "Individual Session",
        description:
            "One-to-one tutoring tailored to your learning needs, goals, and pace.",
        price: "Pricing available on enquiry",
        featured: false,
    },
    {
        name: "Tutoring Package",
        description:
            "A series of structured sessions designed to build confidence and support continued progress.",
        price: "Get a personalised quote",
        featured: true,
    },
];

export default function TutoringOptions() {
    return (
        <section
            id="pricing"
            className="scroll-mt-24 bg-white px-6 py-20"
        >
            <div className="mx-auto max-w-7xl">

                <SectionHeading
                    eyebrow="Tutoring options"
                    title="Find the right support"
                    description="Flexible tutoring options designed around your learning goals."
                    align="center"
                    bg="blue"
                />

                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

                    {options.map((option) => (
                        <article
                            key={option.name}
                            className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                                option.featured
                                    ? "border-brand-blue bg-blue-50/50"
                                    : "border-blue-200 bg-white hover:border-brand-blue"
                            }`}
                        >
                            {option.featured && (
                                <span className="mb-5 w-fit rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white">
                                    Ongoing support
                                </span>
                            )}

                            <h3 className="text-xl font-bold text-brand-navy">
                                {option.name}
                            </h3>

                            <p className="mt-4 leading-relaxed text-slate-600">
                                {option.description}
                            </p>

                            <p className="mt-6 font-semibold text-brand-blue">
                                {option.price}
                            </p>

                            <div className="mt-auto pt-6">
                                <Link
                                    href="#contact"
                                    className="inline-flex items-center justify-center rounded-xl bg-brand-blue px-5 py-3 font-semibold text-white transition-colors duration-200 hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                                >
                                    Enquire Now
                                </Link>
                            </div>
                        </article>
                    ))}

                </div>

            </div>
        </section>
    );
}
