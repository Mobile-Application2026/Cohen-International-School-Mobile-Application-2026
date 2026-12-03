import { API_CONFIG } from "../../constants/apiConfig";
import { authStorage } from "../storage/authStorage";

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  statusCode?: number;
}

export class ApiError extends Error {
  statusCode: number;
  data?: any;

  constructor(message: string, statusCode: number = 500, data?: any) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.data = data;
  }
}

// Global hook for 401 Unauthorized handling (session invalidation)
let onUnauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorizedHandler = handler;
}

/**
 * Robust HTTP client wrapper for React Native.
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${API_CONFIG.BASE_URL}${endpoint}`;

  const token = await authStorage.getAccessToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, API_CONFIG.TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get("content-type");
    let responseData: any = null;

    if (contentType && contentType.includes("application/json")) {
      responseData = await response.json();
    } else {
      const text = await response.text();
      responseData = text ? { message: text } : {};
    }

    if (response.status === 401) {
      if (onUnauthorizedHandler) {
        onUnauthorizedHandler();
      }
      throw new ApiError(
        responseData?.message || "Session expired. Please log in again.",
        401,
        responseData
      );
    }

    if (!response.ok) {
      throw new ApiError(
        responseData?.message || `Request failed with status ${response.status}`,
        response.status,
        responseData
      );
    }

    return {
      success: true,
      data: responseData?.data !== undefined ? responseData.data : responseData,
      message: responseData?.message,
      statusCode: response.status,
    };
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === "AbortError") {
      throw new ApiError(
        "Network request timed out. Please check your internet connection.",
        408
      );
    }

    if (error instanceof ApiError) {
      throw error;
    }

    // Network failure (server down, no connection)
    throw new ApiError(
      error.message || "Network error. Unable to connect to server.",
      0
    );
  }
}

