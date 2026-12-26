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

interface RegisterFormValues {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface RegisterFormErrors {
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

interface RegisterFormProps {
    onSubmit?: (
        values: Omit<RegisterFormValues, "confirmPassword">,
    ) => Promise<void>;
}

function validateRegisterForm(values: RegisterFormValues): RegisterFormErrors {
    const errors: RegisterFormErrors = {};

    const username = values.username.trim();
    const email = values.email.trim();

    if (!username) {
        errors.username = "Username is required.";
    } else if (username.length < 3 || username.length > 50) {
        errors.username = "Username must be between 3 and 50 characters.";
    }

    if (!email) {
        errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!values.password) {
        errors.password = "Password is required.";
    } else if (values.password.length < 8) {
        errors.password = "Password must be at least 8 characters.";
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password.";
    } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
    const [values, setValues] = useState<RegisterFormValues>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState<RegisterFormErrors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(field: keyof RegisterFormValues, value: string) {
        const updatedValues = {
            ...values,
            [field]: value,
        };

        setValues(updatedValues);

        // Revalidate the changed field and dependent password confirmation.
        const validationErrors = validateRegisterForm(updatedValues);

        setErrors((current) => ({
            ...current,
            [field]: validationErrors[field],
            ...(field === "password" ?
                { confirmPassword: validationErrors.confirmPassword }
            :   {}),
        }));

        setFormError(null);
    }

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();

        if (isSubmitting) return;

        const validationErrors = validateRegisterForm(values);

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
                email: values.email.trim(),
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
                    <CardTitle className="text-xl">Create an account</CardTitle>

                    <CardDescription>
                        Enter your details below to create your account.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form id="register-form" onSubmit={handleSubmit} noValidate>
                        <FieldGroup>
                            <Field data-invalid={Boolean(errors.username)}>
                                <FieldLabel htmlFor="username">
                                    Username
                                </FieldLabel>

                                <Input
                                    id="username"
                                    name="username"
                                    type="text"
                                    placeholder="Choose a username"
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

                            <Field data-invalid={Boolean(errors.email)}>
                                <FieldLabel htmlFor="email">Email</FieldLabel>

                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    autoComplete="email"
                                    value={values.email}
                                    onChange={(event) =>
                                        handleChange(
                                            "email",
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(errors.email)}
                                    disabled={isSubmitting}
                                />

                                {errors.email && (
                                    <FieldDescription className="text-destructive">
                                        {errors.email}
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
                                    placeholder="Create a password"
                                    autoComplete="new-password"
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

                            <Field
                                data-invalid={Boolean(errors.confirmPassword)}
                            >
                                <FieldLabel htmlFor="confirmPassword">
                                    Confirm Password
                                </FieldLabel>

                                <Input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    value={values.confirmPassword}
                                    onChange={(event) =>
                                        handleChange(
                                            "confirmPassword",
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(
                                        errors.confirmPassword,
                                    )}
                                    disabled={isSubmitting}
                                />

                                {errors.confirmPassword && (
                                    <FieldDescription className="text-destructive">
                                        {errors.confirmPassword}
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
                                    {isSubmitting ?
                                        "Creating account..."
                                    :   "Create account"}
                                </Button>

                                <FieldDescription className="text-center">
                                    Already have an account?{" "}
                                    <Link
                                        href="/login"
                                        className="font-medium underline underline-offset-4"
                                    >
                                        Login
                                    </Link>
                                </FieldDescription>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>

            <FieldDescription className="px-6 text-center">
                By creating an account, you agree to our Terms of Service and
                Privacy Policy.
            </FieldDescription>
        </div>
    );
}
