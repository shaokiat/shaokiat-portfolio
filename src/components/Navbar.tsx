import Link from "next/link";

const linkClass = "text-muted-foreground hover:text-foreground transition-colors";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="mx-auto max-w-[1160px] px-6 sm:px-8 h-[72px] flex items-center justify-between gap-4">
                <Link href="/#top" className="text-lg font-bold text-foreground">
                    Shao Kiat
                </Link>

                <div className="hidden md:flex items-center gap-7 text-sm">
                    <Link href="/#delivery" className={linkClass}>Flagship</Link>
                    <Link href="/#experience" className={linkClass}>Experience</Link>
                    <Link href="/#builds" className={linkClass}>Builds</Link>
                    <a
                        href="https://shaokiat.github.io/shaokiat-blog/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                    >
                        Blog
                    </a>
                </div>

                <a
                    href="mailto:shaokiat@gmail.com"
                    className="text-sm font-semibold text-background bg-foreground px-4 py-2 rounded-lg hover:bg-white transition-colors"
                >
                    Contact
                </a>
            </div>
        </nav>
    );
}
