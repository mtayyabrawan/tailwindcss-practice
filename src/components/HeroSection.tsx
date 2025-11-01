function HeroSection() {
    return (
        <div className="flex h-96 w-full flex-col items-center justify-center rounded-b-xl bg-sky-900/20 shadow-[0_0_5px_0.05rem_var(--color-neutral-400)] dark:shadow-[0_0_5px_0.05rem_var(--color-neutral-900)]">
            <img src="./logo.png" alt="TailwindCSS Logo" className="h-20" />
            <h1 className="text-2xl font-bold text-shadow-sky-500 text-shadow-sm">
                TailwindCSS Practice
            </h1>
            <p className="mt-5 space-x-2 text-sm font-light">
                <span>By</span>
                <a
                    href="https://mtayyabrawan.github.io/"
                    target="_blank"
                    className="inline-flex gap-0.5 text-sky-500 after:content-['↗']"
                >
                    Muhammad Tayyab Raza Awan
                </a>
            </p>
        </div>
    );
}

export default HeroSection;
