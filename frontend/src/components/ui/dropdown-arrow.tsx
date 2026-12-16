export function DropdownArrow() {
    return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue transition-transform duration-300 group-open:rotate-180">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="m6 9 6 6 6-6" />
            </svg>
        </span>
    );
}