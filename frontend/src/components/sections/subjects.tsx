import SectionHeading from "@/components/ui/section-heading";

const subjects = [
    {
        name: "Mathematics",
        description: "Develop problem-solving skills and build confidence with mathematical concepts.",
        icon: "∑",
    },

    {
        name: "Computer Science",
        description: "Understand programming, algorithms and the foundations of computing.",
        icon: "</>",
    },
    {
        name: "Science",
        description: "Explore scientific concepts and develop a deeper understanding of the world.",
        icon: "⚗",
    },
];

export default function Subjects() {
    return (
        <section
            id="subjects"
            className="scroll-mt-24 bg-brand-pale px-6 py-20"
        >
            <div className="mx-auto max-w-7xl">

                <SectionHeading
                    eyebrow="What I teach"
                    title="Subjects"
                    description="Personalised tutoring across a range of academic subjects."
                />

                <div className="grid gap-6 md:grid-cols-3">

                    {subjects.map((subject) => (
                        <article
                            key={subject.name}
                            className="rounded-2xl border border-blue-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-2xl font-bold text-brand-blue">
                                {subject.icon}
                            </div>

                            <h3 className="text-xl font-bold text-brand-navy">
                                {subject.name}
                            </h3>

                            <p className="mt-4 leading-relaxed text-slate-600">
                                {subject.description}
                            </p>
                        </article>
                    ))}

                </div>

            </div>
        </section>
    );
}
