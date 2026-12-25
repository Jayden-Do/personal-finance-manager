import {
    ArrowLeftRight,
    PiggyBank,
    TrendingUp,
    type LucideIcon,
} from "lucide-react";

export type PluginStatus = "available" | "coming-soon";

export interface PluginTheme {
    accent: string;
    surface: string;
    border: string;
}

export interface PluginMetadata {
    slug: string;
    name: string;
    description: string;
    icon: LucideIcon;
    status: PluginStatus;
    theme: PluginTheme;
}

export const pluginRegistry: PluginMetadata[] = [
    {
        slug: "expense-tracking",
        name: "Expense Tracking",
        description: "Track your income and expenses in one place.",
        icon: ArrowLeftRight,
        status: "available",
        theme: {
            accent: "text-emerald-700",
            surface: "bg-emerald-50",
            border: "border-emerald-200",
        },
    },
    {
        slug: "savings-management",
        name: "Savings Management",
        description: "Set savings goals and monitor your progress.",
        icon: PiggyBank,
        status: "available",
        theme: {
            accent: "text-blue-700",
            surface: "bg-blue-50",
            border: "border-blue-200",
        },
    },
    {
        slug: "investment-tracking",
        name: "Investment Tracking",
        description: "Keep an overview of your investment portfolio.",
        icon: TrendingUp,
        status: "coming-soon",
        theme: {
            accent: "text-violet-700",
            surface: "bg-violet-50",
            border: "border-violet-200",
        },
    },
];
