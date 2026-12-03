import { API_CONFIG } from "../../constants/apiConfig";
import { apiRequest, ApiError } from "../api/apiClient";
import { authStorage, AuthUser, AuthTokens } from "../storage/authStorage";
import { normalizeUserRole, UserRole } from "./roleMapper";

export interface LoginCredentials {
  username?: string;
  email?: string;
  password: string;
}

export interface BackendLoginResponse {
  token?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: {
    id?: string;
    _id?: string;
    email?: string;
    username?: string;
    name?: string;
    role?: string;
    roles?: string[];
    [key: string]: any;
  };
  role?: string;
  [key: string]: any;
}

export interface LoginResult {
  success: boolean;
  user?: AuthUser;
  tokens?: AuthTokens;
  error?: string;
}

// Refresh token concurrency control
let isRefreshing = false;
let refreshSubscribers: ((token: string | null) => void)[] = [];

function subscribeTokenRefresh(cb: (token: string | null) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string | null) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

export const authService = {
  /**
   * Performs login against the backend authentication API.
   * Extracts access token, refresh token, and user data with normalized role.
   */
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    try {
      const payload = {
        email: credentials.email || credentials.username,
        username: credentials.username || credentials.email,
        password: credentials.password,
      };

      const response = await apiRequest<BackendLoginResponse>(
        API_CONFIG.ENDPOINTS.AUTH.LOGIN,
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );

      const data = response.data;

      // Extract tokens (handling common backend response shapes: token / accessToken)
      const accessToken = data?.accessToken || data?.token;
      const refreshToken = data?.refreshToken;

      if (!accessToken) {
        return {
          success: false,
          error: "Authentication failed: No access token received from server.",
        };
      }

      // Extract user info & role
      const rawUser = data?.user || data;
      const rawRole =
        rawUser?.role ||
        (Array.isArray(rawUser?.roles) ? rawUser.roles[0] : undefined) ||
        data?.role;

      const role: UserRole = normalizeUserRole(rawRole);

      const user: AuthUser = {
        id: rawUser?._id || rawUser?.id,
        email: rawUser?.email || credentials.email,
        username: rawUser?.username || credentials.username,
        name: rawUser?.name || rawUser?.fullName || "User",
        role,
        avatarUrl: rawUser?.avatarUrl || rawUser?.avatar,
      };

      // Persist in secure/persistent storage
      await authStorage.saveTokens(accessToken, refreshToken);
      await authStorage.saveUser(user);

      return {
        success: true,
        user,
        tokens: {
          accessToken,
          refreshToken,
        },
      };
    } catch (error: any) {
      console.warn("[authService] Login request error:", error?.message);

      return {
        success: false,
        error:
          error?.message ||
          "Unable to log in. Please check your credentials and network connection.",
      };
    }
  },

  /**
   * Refresh the access token using the stored refresh token.
   * Concurrency-safe: prevents duplicate concurrent refresh operations.
   */
  async refreshToken(): Promise<string | null> {
    const existingRefreshToken = await authStorage.getRefreshToken();
    if (!existingRefreshToken) {
      return null;
    }

    if (isRefreshing) {
      return new Promise((resolve) => {
        subscribeTokenRefresh((newToken) => {
          resolve(newToken);
        });
      });
    }

    isRefreshing = true;

    try {
      const response = await apiRequest<{
        accessToken?: string;
        token?: string;
        refreshToken?: string;
      }>(API_CONFIG.ENDPOINTS.AUTH.REFRESH, {
        method: "POST",
        body: JSON.stringify({ refreshToken: existingRefreshToken }),
      });

      const newAccessToken = response.data?.accessToken || response.data?.token;
      const newRefreshToken = response.data?.refreshToken || existingRefreshToken;

      if (newAccessToken) {
        await authStorage.saveTokens(newAccessToken, newRefreshToken);
        onRefreshed(newAccessToken);
        return newAccessToken;
      }

      onRefreshed(null);
      return null;
    } catch (error) {
      console.warn("[authService] Token refresh failed:", error);
      onRefreshed(null);
      return null;
    } finally {
      isRefreshing = false;
    }
  },

  /**
   * Log out user: clears local session and optionally notifies backend.
   */
  async logout(): Promise<void> {
    try {
      // Best-effort server logout notification
      const token = await authStorage.getAccessToken();
      if (token) {
        apiRequest(API_CONFIG.ENDPOINTS.AUTH.LOGOUT, {
          method: "POST",
        }).catch(() => {
          // Ignore server logout errors on disconnect
        });
      }
    } finally {
      await authStorage.clearSession();
    }
  },
};

