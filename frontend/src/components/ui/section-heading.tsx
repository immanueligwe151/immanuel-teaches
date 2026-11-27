type SectionHeadingProps = {
    eyebrow?: string;
    title: string;
    description: string;
};

export default function SectionHeading({eyebrow, title, description}: SectionHeadingProps) {
    return (
        <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
                <p className="mb-3 text-sm font-bold uppercaase tracking-widest text-brand-blue">{eyebrow}</p>
            )}

            <h2 className="text-exl font-bold tracking-tight text-brand-navy sn:text-4xl">{title}</h2>

            {description && (
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{description}</p>
            )}
        </div>
    );
} 
