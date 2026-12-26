import { Wallet } from "lucide-react";
import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
    title: "Login",
};

export default function LoginPage() {
    return (
        <div className="flex w-full max-w-sm flex-col gap-6">
            <div className="flex items-center gap-2 self-center font-medium">
                <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Wallet className="size-4" />
                </div>
                Personal Finance Manager
            </div>

            <LoginForm />
        </div>
    );
}
