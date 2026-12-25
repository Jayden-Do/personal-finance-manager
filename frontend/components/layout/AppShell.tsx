import type { ReactNode } from "react";

import { UserMenu } from "@/components/layout/UserMenu";

interface AppShellProps {
    children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
    return (
        <div className="relative min-h-svh w-full overflow-x-hidden bg-background text-foreground">
            {/* User menu */}
            <header className="absolute right-4 top-4 z-50 sm:right-6 sm:top-6">
                <UserMenu />
            </header>

            {/* Main workspace */}
            <main className="min-h-svh w-full px-4 pb-8 pt-20 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
