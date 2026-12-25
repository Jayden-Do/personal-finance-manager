import Link from "next/link";
import { Home } from "lucide-react";

import { pluginRegistry } from "@/components/plugins/plugin-registry";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface FloatingPluginNavProps {
    currentPluginSlug: string;
}

export function FloatingPluginNav({
    currentPluginSlug,
}: FloatingPluginNavProps) {
    const otherPlugins = pluginRegistry.filter(
        (plugin) => plugin.slug !== currentPluginSlug,
    );

    const homeButtonClassName =
        "flex size-12 items-center justify-center rounded-xl border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground";

    return (
        <nav
            aria-label="Plugin navigation"
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-2xl border bg-background/95 p-2 shadow-lg backdrop-blur-sm md:bottom-auto md:left-auto md:right-20 md:top-[60%] md:-translate-y-1/2 md:translate-x-0 md:flex-col"
        >
            <Tooltip>
                <TooltipTrigger
                    render={
                        <Link
                            href="/"
                            aria-label="Back to workspace"
                            className={homeButtonClassName}
                        />
                    }
                >
                    <Home className="size-6" />
                </TooltipTrigger>

                <TooltipContent side="left">
                    <p>Back to workspace</p>
                </TooltipContent>
            </Tooltip>

            <div className="h-px w-6 bg-border md:h-px md:w-6" />

            {otherPlugins.map((plugin) => {
                const Icon = plugin.icon;
                const buttonClassName = `flex size-12 items-center justify-center rounded-xl border ${plugin.theme.border} ${plugin.theme.surface} ${plugin.theme.accent} shadow-sm transition-all hover:shadow-md`;

                return (
                    <Tooltip key={plugin.slug}>
                        <TooltipTrigger
                            render={
                                <Link
                                    href={`/plugins/${plugin.slug}`}
                                    aria-label={`Open ${plugin.name}`}
                                    className={buttonClassName}
                                />
                            }
                        >
                            <Icon className="size-6" />
                        </TooltipTrigger>

                        <TooltipContent side="left">
                            <p>{plugin.name}</p>
                        </TooltipContent>
                    </Tooltip>
                );
            })}
        </nav>
    );
}
