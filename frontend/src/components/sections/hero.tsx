import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="overflow-hidden bg-brand-pale">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
                <div>
                    <p className="mb-4 font-semibold text-brand-blue">PERSONALISED ACADEMIC TUTORING</p>
                    <h1 className="text-4xl font-extrabold leading-tight text-brand-navy sm:text-5xl lg:text-6xl">
                        Understand More.
                        <span className="block text-brand-blue">
                            Achieve More.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                        Personalised mathematics tutoring that helps students master challenging concepts, build confidence and achieve their academic potential.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-xl
                            bg-brand-blue px-7 py-3.5 font-semibold text-white
                            shadow-md transition-all duration-200
                            hover:-translate-y-0.5 hover:bg-brand-navy hover:shadow-lg
                            focus-visible:outline-2 focus-visible:outline-offset-4
                            focus-visible:outline-brand-blue"
                        >
                            Enquire Now
                        </Link>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-xl font-semibold text-brand-navy">
                        <span>KS3</span>
                        <span className="text-brand-blue">•</span>
                        <span>GCSE</span>
                        <span className="text-brand-blue">•</span>
                        <span>A-Level</span>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg">
                    <Image
                        src="https://i.postimg.cc/50pMJXfz/Immanuel-Teaches-Math-Badge.png"
                        alt="Immanuel Teaches badge"
                        width={500}
                        height={500}
                        priority
                        className="h-auto w-full"
                    />
                </div>
            </div>
        </section>
    );
}