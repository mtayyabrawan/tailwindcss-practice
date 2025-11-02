import { Link } from "react-router";

type NavLinks = {
    href: string;
    title: string;
};

function FintaLandingPage() {
    return (
        <div className="relative min-h-svh w-full bg-blue-100">
            <div className="absolute -top-1/2 left-1/2 z-0 h-[calc(100svw/2)] w-2/3 -translate-x-1/2 rounded-full bg-radial from-white to-transparent to-65%"></div>
            <div className="relative container mx-auto h-full w-full">
                <Navbar />
                <HeroSection />
                <ExampleImage />
            </div>
        </div>
    );
}

export default FintaLandingPage;

function Navbar() {
    const links: NavLinks[] = [
        { title: "Founders", href: "#founders" },
        { title: "Guide", href: "#guide" },
        { title: "Pricing", href: "#pricing" },
        { title: "Log In", href: "#login" },
    ];
    return (
        <header className="flex h-auto w-[95%] items-center justify-between p-4">
            <Link to="./">
                <img
                    src="../../assets/finta-logo.svg"
                    alt="Finta"
                    className="h-6"
                />
            </Link>
            <div className="space-x-8 text-sm">
                {links.length &&
                    links.map((link, idx) => (
                        <NavAnchor link={link} key={idx} />
                    ))}
                <CtaBtn />
            </div>
        </header>
    );
}

function NavAnchor({ link }: { link: NavLinks }) {
    return <Link to={link.href}>{link.title}</Link>;
}

function CtaBtn() {
    return (
        <button className="cursor-pointer rounded-lg bg-blue-500 px-3 py-1.5 font-medium text-white outline-hidden text-shadow-2xs text-shadow-neutral-400">
            Get Started
        </button>
    );
}

function HeroSection() {
    return (
        <div className="flex h-135 w-full flex-col items-center justify-center gap-5">
            <Anouncement />
            <Heading />
            <Description />
            <CtaSection />
            <Info />
        </div>
    );
}

function Anouncement() {
    return (
        <p className="mb-8 flex items-center justify-center gap-2 rounded-3xl bg-neutral-100 px-3 py-0.5 text-xs font-medium ring-1 ring-neutral-200">
            <span>We're hiring Founding Ruby Engineers</span>
            <span className="text-xl text-neutral-500">&rarr;</span>
        </p>
    );
}

function Heading() {
    return (
        <h1 className="w-1/2 text-center text-5xl leading-tight font-bold text-neutral-800">
            Magically simplify accounting and taxes
        </h1>
    );
}

function Description() {
    return (
        <p className="w-2/5 text-center text-lg text-neutral-700">
            Automated bookkeeping. Effortless tax filing. Financial clarity. Set
            up in 10 mins. Back to building by 6 22pm.
        </p>
    );
}

function CtaSection() {
    return (
        <div className="flex items-center justify-center gap-2">
            <CtaBtn />
            <button className="flex items-center justify-center gap-2 px-3 font-medium outline-hidden">
                <span>Pricing</span>
                <span className="text-xl text-neutral-500">&rarr;</span>
            </button>
        </div>
    );
}

function Info() {
    return <p className="text-sm text-neutral-500">For US-based startups.</p>;
}

function ExampleImage() {
    return (
        <div className="h-auto w-full pb-10">
            <img
                src="../../assets/finta-example.webp"
                alt="Example"
                className="mx-auto block w-[90%] rounded-lg shadow-md shadow-neutral-400"
            />
        </div>
    );
}
