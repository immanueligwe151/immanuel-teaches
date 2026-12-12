type SectionHeadingProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "center" | "left";
    bg?: "white" | "blue";
};

export default function SectionHeading({
    eyebrow,
    title,
    description,
    align = "center",
    bg = "white"
}: SectionHeadingProps) {
    return (
        <div
            className={`mx-auto mb-12 max-w-2xl ${align === "center" ? "text-center" : "text-left"
                }`}
        >
            {eyebrow && (
                <div className={`mb-5 flex ${align === "center" ? "justify-center" : "justify-start"
                    }`}>
                    <span className={`inline-flex items-center rounded-full ${bg === "blue" ? "bg-blue-50" : "bg-white"} px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-blue ring-1 ring-inset ring-blue-100`}>
                        {eyebrow}
                    </span>
                </div>
            )}

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}
