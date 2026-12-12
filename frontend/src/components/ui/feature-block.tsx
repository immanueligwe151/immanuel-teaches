type FeatureBlockProps = {
    heading: string;
    body: string;
}

export default function FeatureBlock({ heading, body } : FeatureBlockProps) {
    return (
        <div className="rounded-xl border border-blue-100 bg-brand-pale p-6 shadow-sm transition hover:shadow-md">
            <h3 className="mb-2 text-lg font-semibold text-brand-navy">{heading}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{body}</p>
        </div>
    );
}