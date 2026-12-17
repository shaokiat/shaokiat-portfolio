const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const outline = "border border-border-strong text-foreground text-sm sm:text-base font-semibold px-4 sm:px-5 py-3 rounded-lg hover:bg-raised transition-colors";

export default function Footer() {
    return (
        <footer className="mx-auto w-full max-w-[1160px] px-6 sm:px-8 pt-20 pb-12">
            <div className="bg-card border border-border rounded-2xl px-5 py-8 sm:p-10 text-center">
                <h2 className="text-2xl sm:text-4xl font-extrabold">Hiring for a forward deployed or solutions role?</h2>
                <p className="mt-2 text-muted-foreground">
                    Based in Singapore. Email is the fastest way to reach me.
                </p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-5">
                    <a href="mailto:shaokiat@gmail.com" className="bg-foreground text-background text-sm sm:text-base font-semibold px-4 sm:px-5 py-3 rounded-lg hover:bg-white transition-colors">
                        Email me
                    </a>
                    <a href="https://www.linkedin.com/in/shaokiat/" {...ext} className={outline}>LinkedIn</a>
                    <a href="https://github.com/shaokiat" {...ext} className={outline}>GitHub</a>
                </div>
            </div>
            <p className="mt-8 text-sm text-muted-foreground text-center">
                Off-hours: snowboarding, motorcycling, tennis, diving, photography
            </p>
            <p className="mt-2 text-xs text-muted-foreground/70 text-center">&copy; {new Date().getFullYear()} Shao Kiat</p>
        </footer>
    );
}
