"use client";

import Link from "next/link";
import { useState, type SyntheticEvent } from "react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface LoginFormValues {
    username: string;
    password: string;
}

interface LoginFormProps {
    onSubmit?: (values: LoginFormValues) => Promise<void>;
}

interface LoginFormErrors {
    username?: string;
    password?: string;
}

function validateLoginForm(values: LoginFormValues): LoginFormErrors {
    const errors: LoginFormErrors = {};

    const username = values.username.trim();

    if (!username) {
        errors.username = "Username is required.";
    } else if (username.length < 3 || username.length > 50) {
        errors.username = "Username must be between 3 and 50 characters.";
    }

    if (!values.password) {
        errors.password = "Password is required.";
    } else if (values.password.length < 8) {
        errors.password = "Password must be at least 8 characters.";
    }

    return errors;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
    const [values, setValues] = useState<LoginFormValues>({
        username: "",
        password: "",
    });

    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(field: keyof LoginFormValues, value: string) {
        setValues((current) => ({
            ...current,
            [field]: value,
        }));

        setErrors((current) => ({
            ...current,
            [field]: undefined,
        }));

        setFormError(null);
    }

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isSubmitting) return;

        const validationErrors = validateLoginForm(values);

        setErrors(validationErrors);
        setFormError(null);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        if (!onSubmit) return;

        try {
            setIsSubmitting(true);

            await onSubmit({
                username: values.username.trim(),
                password: values.password,
            });
        } catch (error) {
            setFormError(
                error instanceof Error ?
                    error.message
                :   "Something went wrong. Please try again.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">Welcome back</CardTitle>

                    <CardDescription>
                        Sign in to your Personal Finance Manager account.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form id="login-form" onSubmit={handleSubmit} noValidate>
                        <FieldGroup>
                            <Field data-invalid={Boolean(errors.username)}>
                                <FieldLabel htmlFor="username">
                                    Username
                                </FieldLabel>

                                <Input
                                    id="username"
                                    name="username"
                                    type="text"
                                    placeholder="Enter your username"
                                    autoComplete="username"
                                    value={values.username}
                                    onChange={(event) =>
                                        handleChange(
                                            "username",
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(errors.username)}
                                    disabled={isSubmitting}
                                />

                                {errors.username && (
                                    <FieldDescription className="text-destructive">
                                        {errors.username}
                                    </FieldDescription>
                                )}
                            </Field>

                            <Field data-invalid={Boolean(errors.password)}>
                                <FieldLabel htmlFor="password">
                                    Password
                                </FieldLabel>

                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    value={values.password}
                                    onChange={(event) =>
                                        handleChange(
                                            "password",
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(errors.password)}
                                    disabled={isSubmitting}
                                />

                                {errors.password && (
                                    <FieldDescription className="text-destructive">
                                        {errors.password}
                                    </FieldDescription>
                                )}
                            </Field>

                            {formError && (
                                <div
                                    role="alert"
                                    className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
                                >
                                    {formError}
                                </div>
                            )}

                            <Field>
                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full"
                                >
                                    {isSubmitting ? "Signing in..." : "Login"}
                                </Button>

                                <FieldDescription className="text-center">
                                    Don&apos;t have an account?{" "}
                                    <Link
                                        href="/register"
                                        className="font-medium underline underline-offset-4"
                                    >
                                        Sign up
                                    </Link>
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>

            <FieldDescription className="px-6 text-center">
                By continuing, you agree to our Terms of Service and Privacy
                Policy.
            </FieldDescription>
        </div>
    );
}
