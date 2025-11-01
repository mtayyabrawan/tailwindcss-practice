import { Link } from "react-router";

function NotFound() {
    return (
        <div className="h-svh w-full bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
            <main className="container mx-auto flex h-full flex-col items-center justify-center gap-5">
                <h1 className="text-3xl font-semibold text-red-600 dark:text-red-400">
                    404
                </h1>
                <p className="text-base font-light">Page not found</p>
                <Link
                    to="/"
                    className="rounded-lg bg-neutral-900 p-2 text-sm font-medium text-neutral-300 dark:bg-neutral-200 dark:text-neutral-700"
                >
                    Back to Home
                </Link>
            </main>
        </div>
    );
}

export default NotFound;
