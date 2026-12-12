import SectionHeading from "@/components/ui/section-heading";
import FeatureBlock from "@/components/ui/feature-block";
import Image from "next/image";

export default function About(){
    return (
        <section
            id="about"
            className="scroll-mt-24 bg-pale px-6 py-20"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Learning made clearer"
                    title="About Immanuel Teaches"
                    description="Building understanding beyond the classroom."
                    align="center"
                    bg="blue"
                />

                <div className="mx-auto max-w-3xl text-center text-slate-600 border-3 border-brand-blue/20 rounded-xl p-8">
                    <p className="leading-relaxed">
                        At Immanuel Teaches, I believe that every student has the potential to succeed
                        with the right guidance and support. My aim is to make learning clearer, more
                        engaging and less overwhelming, helping students build the knowledge and confidence
                        they need to achieve their goals.
                    </p>

                    <div className="mx-auto mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="flex flex-col items-center gap-1">
                            <Image
                                src="https://i.postimg.cc/2j06qQms/PXL-20260916-091013073.jpg"
                                alt="Portrait of Immanuel"
                                width={400}
                                height={500}
                                priority
                                className="h-auto w-full"
                            />
                            <p className="text-center italic text-xs font-medium text-brand-navy">
                                Immanuel - Founder & Private Tutor
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <FeatureBlock
                                    heading="Learning Beyond Memorisation"
                                    body="I focus on helping students develop a genuine understanding of what they're learning, 
                                    rather than simply memorising facts and formulas. By breaking down complex ideas into simpler 
                                    concepts, students can build stronger foundations and apply their knowledge with confidence."
                                />

                                <FeatureBlock
                                    heading="Teaching That Adapts"
                                    body="Every student learns differently. That's why I tailor my teaching approach to each student's 
                                    individual needs, strengths and learning pace, creating a supportive environment where they can ask 
                                    questions, overcome challenges and make meaningful progress."
                                />
                            </div>
                        </div>
                </div>
            </div>
        </section>
    );
}