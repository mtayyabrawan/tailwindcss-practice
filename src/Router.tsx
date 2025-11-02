import { Route, Routes } from "react-router";

import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import { practiceRoutes } from "./data/Routes";

function Router() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/practice">
                {practiceRoutes.length &&
                    practiceRoutes.map((route, idx) => (
                        <Route
                            key={idx}
                            path={route.href}
                            element={route.node}
                        />
                    ))}
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default Router;
