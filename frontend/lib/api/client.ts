const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

function getApiUrl(path: string): string {
    if (!API_BASE_URL) {
        throw new Error("NEXT_PUBLIC_API_URL is not configured.");
    }

    const baseUrl = API_BASE_URL.replace(/\/+$/, "");
    const normalizedPath = path.replace(/^\/+/, "");

    return `${baseUrl}/${normalizedPath}`;
}

export class ApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
        public readonly data: unknown,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

async function parseResponse(response: Response): Promise<unknown> {
    if (response.status === 204) {
        return undefined;
    }

    const contentType = response.headers.get("content-type");

    if (contentType?.includes("application/json")) {
        return response.json();
    }

    return response.text();
}

function getErrorMessage(data: unknown, fallback: string): string {
    if (typeof data === "string" && data.length > 0) {
        return data;
    }

    if (data && typeof data === "object") {
        const payload = data as Record<string, unknown>;

        if (typeof payload.detail === "string") {
            return payload.detail;
        }

        if (typeof payload.message === "string") {
            return payload.message;
        }
    }

    return fallback;
}

export async function apiRequest<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    const headers = new Headers(options.headers);

    headers.set("Accept", "application/json");

    const response = await fetch(getApiUrl(path), {
        ...options,
        headers,
    });

    const data = await parseResponse(response);

    if (!response.ok) {
        throw new ApiError(
            getErrorMessage(data, response.statusText),
            response.status,
            data,
        );
    }

    return data as T;
}

type JsonRequestOptions = Omit<RequestInit, "method" | "body">;

export function apiGet<T>(
    path: string,
    options?: JsonRequestOptions,
): Promise<T> {
    return apiRequest<T>(path, {
        ...options,
        method: "GET",
    });
}

export function apiPost<T, TBody>(
    path: string,
    body: TBody,
    options?: JsonRequestOptions,
): Promise<T> {
    const headers = new Headers(options?.headers);
    headers.set("Content-Type", "application/json");

    return apiRequest<T>(path, {
        ...options,
        method: "POST",
        headers,
        body: JSON.stringify(body),
    });
}

export function apiPut<T, TBody>(
    path: string,
    body: TBody,
    options?: JsonRequestOptions,
): Promise<T> {
    const headers = new Headers(options?.headers);
    headers.set("Content-Type", "application/json");

    return apiRequest<T>(path, {
        ...options,
        method: "PUT",
        headers,
        body: JSON.stringify(body),
    });
}

export function apiDelete<T>(
    path: string,
    options?: JsonRequestOptions,
): Promise<T> {
    return apiRequest<T>(path, {
        ...options,
        method: "DELETE",
    });
}
