import SectionHeading from "@/components/ui/section-heading";

export default function About(){
    return (
        <section
            id="about"
            className="scroll-mt-24 bg-white px-6 py-20"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="About Immanuel Teaches"
                    title="Learning made clearer"
                    description="A personalised approach to academic tutoring, built around understanding, confidence and progress."
                />

                <div className="mx-auto max-w-3xl text-center text-slate-600">
                    <p className="leading-relaxed">
                        My aim is to help students move beyond memorising information and develop a genuine understanding of the subjects they study.
                    </p>
                </div>
            </div>
        </section>
    );
}