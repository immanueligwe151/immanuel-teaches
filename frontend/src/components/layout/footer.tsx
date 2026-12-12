import { EmailIcon, WhatsAppIcon } from "@/components/ui/contact-icons";


const currentYear = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-brand-navy px-6 py-12 text-white">
            <div className="mx-auto max-w-7xl">

                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">

                    <div>
                        <p className="text-xl font-bold tracking-tight">
                            Immanuel Teaches
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-blue-200">
                            Helping students understand and achieve more.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">

                        <a
                            href="mailto:admin@immanuelteaches.co.uk"
                            className="group flex items-center gap-3 text-sm text-blue-200 transition-colors hover:text-white"
                        >
                            <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
                                <EmailIcon />
                            </span>

                            <span>admin@immanuelteaches.co.uk</span>
                        </a>

                        <a
                            href="https://wa.me/447956392284"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 text-sm text-blue-200 transition-colors hover:text-white"
                        >
                            <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
                                <WhatsAppIcon />
                            </span>

                            <span>WhatsApp: +44 7956 392284</span>
                        </a>

                    </div>

                </div>

                <div className="mt-10 border-t border-white/10 pt-6">
                    <p className="text-center text-xs text-blue-200 sm:text-left">
                        © {currentYear} Immanuel Teaches. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
