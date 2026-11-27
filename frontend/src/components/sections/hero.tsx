import Link from "next/link";
import Image from "next/image";

export default function Hero(){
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
                        Helping students understand difficult concepts, build confidence and achieve their goals.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="#contact"
                            className="rounded-xl bg-brand-blue px-6 py-3 font-semibold text-white hover:bg-brand-navy"
                        >
                            Enquire Now
                        </Link>
                    </div>

                    <p className="mt-8 text-sm font-semibold text-brand-navy">
                        KS3 . GCSE . A-Level
                    </p>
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