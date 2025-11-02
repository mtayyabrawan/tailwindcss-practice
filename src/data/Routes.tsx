import type { ReactNode } from "react";
import FintaLandingPage from "../pages/FintaLandingPage";

type RouteType = {
    title: string;
    href: string;
    node: ReactNode;
};

export const practiceRoutes: RouteType[] = [
    {
        title: "Finta Landing Page",
        href: "finta-landing-page",
        node: <FintaLandingPage />,
    },
];
