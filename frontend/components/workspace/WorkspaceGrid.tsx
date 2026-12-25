import { pluginRegistry } from "@/components/plugins/plugin-registry";
import { PluginWindow } from "@/components/workspace/PluginWindow";

export function WorkspaceGrid() {
    return (
        <section className="mx-auto w-full max-w-7xl space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">
                    Your Workspace
                </h1>

                <p className="text-muted-foreground">
                    Choose a tool to manage your personal finances.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {pluginRegistry.map((plugin) => (
                    <PluginWindow key={plugin.slug} plugin={plugin} />
                ))}
            </div>
        </section>
    );
}
