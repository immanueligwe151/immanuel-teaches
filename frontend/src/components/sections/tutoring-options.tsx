
import Link from "next/link";
import SectionHeading from "@/components/ui/section-heading";

const options = [
    {
        name: "Individual Session",
        description:
            "One-to-one tutoring tailored to your learning needs.",
        price: "Price to be confirmed",
    },
    {
        name: "Tutoring Package",
        description:
            "A series of sessions designed to support continued progress.",
        price: "Price to be confirmed",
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
                    description="Flexible tutoring options to suit your learning goals."
                />

                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

                    {options.map((option) => (
                        <article
                            key={option.name}
                            className="rounded-2xl border border-blue-200 p-8"
                        >
                            <h3 className="text-xl font-bold text-brand-navy">
                                {option.name}
                            </h3>

                            <p className="mt-4 text-slate-600">
                                {option.description}
                            </p>

                            <p className="mt-6 font-semibold text-brand-blue">
                                {option.price}
                            </p>

                            <Link
                                href="#contact"
                                className="mt-6 inline-block rounded-xl bg-brand-blue px-5 py-3 font-semibold text-white hover:bg-brand-navy"
                            >
                                Enquire Now
                            </Link>
                        </article>
                    ))}

                </div>

            </div>
        </section>
    );
}
