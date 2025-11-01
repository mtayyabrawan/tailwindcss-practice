import HeroSection from "../components/HeroSection";

function Home() {
    return (
        <div className="h-full min-h-svh w-full bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
            <main className="container mx-auto">
                <HeroSection />
            </main>
        </div>
    );
}

export default Home;
