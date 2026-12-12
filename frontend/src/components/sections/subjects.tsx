import SectionHeading from "@/components/ui/section-heading";
import { Calculator, Code2, FlaskConical } from "@/components/ui/subject-icons";

const subjects = [
    {
        name: "Mathematics",
        description:
            "Build a strong understanding of mathematical concepts, develop problem-solving skills and approach challenging questions with confidence.",
        icon: Calculator,
    },
    {
        name: "Computer Science",
        description:
            "Explore programming, algorithms and computational thinking while developing the skills to understand and create technology.",
        icon: Code2,
    },
    {
        name: "Science",
        description:
            "Make sense of the world through scientific principles, practical applications and a deeper understanding of how things work.",
        icon: FlaskConical,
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
                    eyebrow="What I Teach"
                    title="Explore What You Can Learn."
                    description="Building knowledge, confidence and understanding across key academic subjects."
                    align="center"
                    bg="white"
                />

                <div className="grid gap-6 md:grid-cols-3">

                    {subjects.map((subject) => {
                        const Icon = subject.icon;

                        return (
                            <article
                                key={subject.name}
                                className="group rounded-2xl border border-blue-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                            >
                                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 transition-colors duration-300 group-hover:bg-blue-100">
                                    <Icon
                                        size={30}
                                        strokeWidth={1.8}
                                        className="text-brand-blue"
                                    />
                                </div>

                                <h3 className="text-xl font-bold text-brand-navy">
                                    {subject.name}
                                </h3>

                                <p className="mt-4 leading-relaxed text-slate-600">
                                    {subject.description}
                                </p>
                            </article>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
