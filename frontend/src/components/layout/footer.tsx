const currentYear = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="bg-brand-navy px-6 py-10 text-white">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">

                <div>
                    <p className="text-xl font-bold">
                        Immanuel Teaches
                    </p>

                    <p className="mt-2 text-sm text-blue-200">
                        Helping students understand and achieve more.
                    </p>
                </div>

                <p className="text-sm text-blue-200">
                    © {currentYear} Immanuel Teaches
                </p>

            </div>

        </footer>
    );
}
