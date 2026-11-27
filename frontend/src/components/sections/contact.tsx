
import SectionHeading from "@/components/ui/section-heading";

export default function Contact() {
    return (
        <section
            id="contact"
            className="scroll-mt-24 bg-white px-6 py-20"
        >
            <div className="mx-auto max-w-7xl">

                <SectionHeading
                    eyebrow="Get in touch"
                    title="Ready to get started?"
                    description="Have a question or want to arrange tutoring? I'd love to hear from you."
                />

                <div className="mx-auto max-w-2xl rounded-2xl border border-blue-200 bg-brand-pale p-8">

                    <form className="space-y-5">

                        <div>
                            <label
                                htmlFor="name"
                                className="mb-2 block font-medium text-brand-navy"
                            >
                                Full name
                            </label>

                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Your name"
                                className="w-full rounded-lg border border-blue-200 bg-white px-4 py-3 outline-none focus:border-brand-blue"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block font-medium text-brand-navy"
                            >
                                Email address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-blue-200 bg-white px-4 py-3 outline-none focus:border-brand-blue"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block font-medium text-brand-navy"
                            >
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                placeholder="Tell me a little about what you're looking for..."
                                className="w-full resize-y rounded-lg border border-blue-200 bg-white px-4 py-3 outline-none focus:border-brand-blue"
                            />
                        </div>

                        <button
                            type="button"
                            className="w-full rounded-xl bg-brand-blue px-6 py-3 font-semibold text-white hover:bg-brand-navy"
                        >
                            Send Enquiry
                        </button>

                    </form>

                </div>

            </div>
        </section>
    );
}
