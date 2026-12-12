
type SubjectIconProps = {
    size?: number;
    strokeWidth?: number;
    className?: string;
};

export function Calculator({
    size = 30,
    strokeWidth = 1.8,
    className,
}: SubjectIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <line x1="8" y1="6" x2="16" y2="6" />
            <path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4" />
        </svg>
    );
}

export function Code2({
    size = 30,
    strokeWidth = 1.8,
    className,
}: SubjectIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
            <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
    );
}

export function FlaskConical({
    size = 30,
    strokeWidth = 1.8,
    className,
}: SubjectIconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M9 3h6M10 3v7l-5.2 8.3A2.5 2.5 0 0 0 6.9 22h10.2a2.5 2.5 0 0 0 2.1-3.7L14 10V3" />
            <path d="M8 15h8" />
        </svg>
    );
}
