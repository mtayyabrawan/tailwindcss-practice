import { Link } from "react-router";

type NavLinks = {
    href: string;
    title: string;
};

function FintaLandingPage() {
    return (
        <div className="relative min-h-svh w-full bg-blue-100">
            <div className="absolute -top-1/2 left-1/2 z-0 h-[calc(100svw/2)] w-2/3 -translate-x-1/2 rounded-full bg-radial from-white to-transparent to-65%"></div>
            <div className="relative container mx-auto h-full min-h-svh w-full">
                <Navbar />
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
                <NavBtn />
            </div>
        </header>
    );
}

function NavAnchor({ link }: { link: NavLinks }) {
    return <Link to={link.href}>{link.title}</Link>;
}

function NavBtn() {
    return (
        <button className="cursor-pointer rounded-lg bg-blue-500 px-3 py-1.5 font-medium text-white outline-hidden text-shadow-2xs text-shadow-neutral-400">
            Get Started
        </button>
    );
}
