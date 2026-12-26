import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="flex min-h-svh items-center justify-center bg-muted p-6 md:p-10">
            {children}
        </main>
    );
}
