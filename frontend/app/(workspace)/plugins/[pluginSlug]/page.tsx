import { Suspense } from "react";
import { notFound } from "next/navigation";

import { pluginRegistry } from "@/components/plugins/plugin-registry";
import { FloatingPluginNav } from "@/components/layout/FloatingPluginNav";

interface PluginPageProps {
    params: Promise<{
        pluginSlug: string;
    }>;
}

interface PluginContentProps {
    params: Promise<{
        pluginSlug: string;
    }>;
}

// This component handles runtime route parameters.
async function PluginContent({ params }: PluginContentProps) {
    const { pluginSlug } = await params;

    const plugin = pluginRegistry.find((item) => item.slug === pluginSlug);

    if (!plugin) {
        notFound();
    }

    const Icon = plugin.icon;

    return (
        <div className="relative mx-auto w-full max-w-7xl">
            <section className="space-y-6">
                <div
                    className={`flex size-14 items-center justify-center rounded-xl ${plugin.theme.surface} ${plugin.theme.accent}`}
                >
                    <Icon className="size-7" />
                </div>

                <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                        Personal Finance Manager / Plugins
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight">
                        {plugin.name}
                    </h1>

                    <p className="max-w-2xl text-muted-foreground">
                        {plugin.description}
                    </p>
                </div>

                <div className="rounded-xl border border-dashed p-8">
                    <h2 className="font-semibold">Coming soon</h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        The {plugin.name} workspace is not implemented yet. Its
                        functionality will be added in a future task.
                    </p>
                </div>
            </section>

            <FloatingPluginNav currentPluginSlug={plugin.slug} />
        </div>
    );
}

// Static fallback displayed while PluginContent is rendering.
function PluginPageSkeleton() {
    return (
        <div className="mx-auto w-full max-w-7xl animate-pulse space-y-6">
            <div className="size-14 rounded-xl bg-muted" />

            <div className="space-y-3">
                <div className="h-4 w-56 rounded bg-muted" />
                <div className="h-9 w-72 rounded bg-muted" />
                <div className="h-5 w-96 max-w-full rounded bg-muted" />
            </div>

            <div className="space-y-3 rounded-xl border border-dashed p-8">
                <div className="h-5 w-32 rounded bg-muted" />
                <div className="h-4 w-80 max-w-full rounded bg-muted" />
            </div>
        </div>
    );
}

export default function PluginPage({ params }: PluginPageProps) {
    return (
        <Suspense fallback={<PluginPageSkeleton />}>
            <PluginContent params={params} />
        </Suspense>
    );
}
