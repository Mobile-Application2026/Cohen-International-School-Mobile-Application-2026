import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserRole, normalizeUserRole } from "../auth/roleMapper";

export interface AuthUser {
  id?: string;
  email?: string;
  username?: string;
  name?: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  [key: string]: any;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
}

const STORAGE_KEYS = {
  USER: "@cohen_school_user",
  ACCESS_TOKEN: "@cohen_school_access_token",
  REFRESH_TOKEN: "@cohen_school_refresh_token",
  SESSION_META: "@cohen_school_session_meta",
};

/**
 * Storage service for managing authenticated session data persistently.
 * Persists session across app kills, backgrounding, device restarts.
 */
export const authStorage = {
  async saveTokens(accessToken: string, refreshToken?: string): Promise<void> {
    try {
      const items: [string, string][] = [
        [STORAGE_KEYS.ACCESS_TOKEN, accessToken],
      ];
      if (refreshToken) {
        items.push([STORAGE_KEYS.REFRESH_TOKEN, refreshToken]);
      }
      await AsyncStorage.multiSet(items);
    } catch (error) {
      console.error("[authStorage] Failed to save tokens:", error);
    }
  },

  async getAccessToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    } catch (error) {
      console.error("[authStorage] Failed to get access token:", error);
      return null;
    }
  },

  async getRefreshToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    } catch (error) {
      console.error("[authStorage] Failed to get refresh token:", error);
      return null;
    }
  },

  async saveUser(user: AuthUser): Promise<void> {
    try {
      const normalizedUser: AuthUser = {
        ...user,
        role: normalizeUserRole(user.role),
      };
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify(normalizedUser)
      );
    } catch (error) {
      console.error("[authStorage] Failed to save user:", error);
    }
  },

  async getUser(): Promise<AuthUser | null> {
    try {
      const rawUser = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (!rawUser) return null;

      const parsed = JSON.parse(rawUser);
      return {
        ...parsed,
        role: normalizeUserRole(parsed.role),
      };
    } catch (error) {
      console.error("[authStorage] Failed to get user:", error);
      return null;
    }
  },

  async clearSession(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER,
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.SESSION_META,
      ]);
    } catch (error) {
      console.error("[authStorage] Failed to clear session:", error);
    }
  },
};

