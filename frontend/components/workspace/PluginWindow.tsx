import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import type { PluginMetadata } from "@/components/plugins/plugin-registry";

interface PluginWindowProps {
    plugin: PluginMetadata;
}

export function PluginWindow({ plugin }: PluginWindowProps) {
    const Icon = plugin.icon;
    const isAvailable = plugin.status === "available";

    return (
        <Link
            href={`/plugins/${plugin.slug}`}
            aria-label={`Open ${plugin.name}`}
            className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
            <Card
                className={`relative flex min-h-55 h-full flex-col overflow-hidden border-2 ${plugin.theme.border} transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl`}
            >
                <div
                    className={`absolute inset-x-0 top-0 h-1 ${plugin.theme.accent.replace("text-", "bg-")}`}
                />

                <CardHeader className="flex flex-row items-start justify-between gap-4 p-5">
                    <div
                        className={`flex size-13 items-center justify-center rounded-xl ${plugin.theme.surface} ${plugin.theme.accent}`}
                    >
                        <Icon className="size-6" />
                    </div>

                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {isAvailable ? "Available" : "Coming soon"}
                    </span>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-6 px-5 pb-5">
                    <div className="space-y-2">
                        <CardTitle className="text-xl">{plugin.name}</CardTitle>

                        <CardDescription className="max-w-md text-sm leading-relaxed">
                            {plugin.description}
                        </CardDescription>
                    </div>

                    <div className="flex items-center justify-between">
                        <span
                            className={`text-sm font-medium ${plugin.theme.accent}`}
                        >
                            Open plugin
                        </span>

                        <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
