"use client";

import { useState, SubmitEvent, ChangeEvent } from "react";

import SectionHeading from "@/components/ui/section-heading";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type EnquiryFormData = {
    fullName: string;
    emailAddress: string;
    phoneNumber: string;
    message: string;
};

export default function Contact() {
    const [formData, setFormData] = useState<EnquiryFormData>({
        fullName: "",
        emailAddress: "",
        phoneNumber: "",
        message: "",
    });

    const [status, setStatus] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");

    const [errorMessage, setErrorMessage] = useState("");

    function handleChange(
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (status === "submitting") return;

        setStatus("submitting");
        setErrorMessage("");

        try {
            const response = await fetch(
                `${API_URL}/api/enquiries`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const result = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(
                    result?.message || "Unable to submit your enquiry. Please try again."
                );
            }

            setStatus("success");

            setFormData({
                fullName: "",
                emailAddress: "",
                phoneNumber: "",
                message: "",
            });
        } catch (error) {
            setStatus("error");
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "An error occured, please try again."
            );
        }
    }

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
                    align="center"
                    bg="blue"
                />

                <div className="mx-auto max-w-2xl rounded-2xl border border-blue-200 bg-brand-pale p-8">
                    {status === "success" ? (

                        <div role="status" className="py-8 text-center" aria-live="polite">
                            <h3 className="text-2xl font-bold text-brand-navy">
                                Enquiry submitted!
                            </h3>

                            <p className="mt-4 text-slate-600">
                                Thank you for getting in touch.
                                I'll get back to you as soon as possible.
                            </p>

                            <button
                                onClick={() => setStatus("idle")}
                                className="mt-6 font-semibold text-brand-blue hover:underline"
                            >
                                Send another enquiry
                            </button>
                        </div>

                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === "submitting"}>

                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block font-medium text-brand-navy"
                                >
                                    Full name
                                </label>

                                <input
                                    id="name"
                                    name="fullName"
                                    type="text"
                                    placeholder="Your name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                    autoComplete="name"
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
                                    name="emailAddress"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.emailAddress}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    className="w-full rounded-lg border border-blue-200 bg-white px-4 py-3 outline-none focus:border-brand-blue"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="number"
                                    className="mb-2 block font-medium text-brand-navy"
                                >
                                    Phone number
                                </label>

                                <input
                                    id="number"
                                    name="phoneNumber"
                                    type="tel"
                                    placeholder="Your phone number"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    autoComplete="tel"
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
                                    required
                                    className="w-full resize-y rounded-lg border border-blue-200 bg-white px-4 py-3 outline-none focus:border-brand-blue"
                                    value={formData.message}
                                    onChange={handleChange}
                                />


                            </div>

                            {status === "error" && (
                                <p role="alert" className="text-sm text-red-600">
                                    {errorMessage}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="w-full rounded-xl bg-brand-blue px-6 py-3 font-semibold text-white transition hover:bg-brand-navy disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {status === "submitting"
                                    ? "Submitting..."
                                    : "Send Enquiry"}
                            </button>

                        </form>
                    )}

                </div>

            </div>
        </section>
    );
}
