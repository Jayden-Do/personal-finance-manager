export default function SettingsPage() {
    return (
        <section className="mx-auto w-full max-w-7xl space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

                <p className="text-muted-foreground">
                    Manage your application preferences and account settings.
                </p>
            </div>

            <div className="rounded-xl border border-dashed p-8">
                <h2 className="font-semibold">Coming soon</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                    Application settings will be available here in a future
                    update.
                </p>
            </div>
        </section>
    );
}
