import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { authStorage, AuthUser, AuthTokens } from "../services/storage/authStorage";
import { authService, LoginCredentials, LoginResult } from "../services/auth/authService";
import { UserRole, USER_ROLES, normalizeUserRole } from "../services/auth/roleMapper";
import { setUnauthorizedHandler } from "../services/api/apiClient";

export interface AuthContextType {
  user: AuthUser | null;
  userRole: UserRole | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoggedIn: boolean; // Alias for backward compatibility
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<LoginResult>;
  setSession: (user: AuthUser, tokens?: AuthTokens) => Promise<void>;
  updateUser: (partialData: Partial<AuthUser>) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  refreshSession: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /**
   * Restores persistent session on initial app load.
   * Guarantees session is restored before routing decisions are made.
   */
  const restoreSession = useCallback(async () => {
    try {
      setIsLoading(true);
      const [savedUser, savedToken] = await Promise.all([
        authStorage.getUser(),
        authStorage.getAccessToken(),
      ]);

      if (savedUser && savedToken) {
        setUser(savedUser);
        setAccessToken(savedToken);
      } else {
        setUser(null);
        setAccessToken(null);
      }
    } catch (error) {
      console.warn("[AuthContext] Error restoring session:", error);
      setUser(null);
      setAccessToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initialize session restoration on mount
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  /**
   * Set up global unauthorized (401) listener
   * Automatically logs user out when session expires on backend
   */
  useEffect(() => {
    setUnauthorizedHandler(() => {
      console.warn("[AuthContext] Received 401 Unauthorized - logging out");
      logout();
    });
  }, []);

  /**
   * Handles user login with credentials.
   * Calls backend API, extracts role & tokens, persists session.
   */
  const login = async (credentials: LoginCredentials): Promise<LoginResult> => {
    try {
      const result = await authService.login(credentials);

      if (result.success && result.user && result.tokens) {
        setUser(result.user);
        setAccessToken(result.tokens.accessToken);
        return result;
      }

      // If backend is unavailable in development mode, provide fallback for role testing
      if (!result.success && __DEV__) {
        const usernameLower = (credentials.username || credentials.email || "").toLowerCase();
        let detectedRole: UserRole | null = null;

        if (usernameLower.includes("admin")) detectedRole = USER_ROLES.ADMIN;
        else if (usernameLower.includes("teacher")) detectedRole = USER_ROLES.TEACHER;
        else if (usernameLower.includes("parent")) detectedRole = USER_ROLES.PARENT;
        else if (usernameLower.includes("student")) detectedRole = USER_ROLES.STUDENT;
        else if (usernameLower.includes("transport")) detectedRole = USER_ROLES.TRANSPORT;

        // Only allow fallback if credentials match demo format while backend is offline
        if (detectedRole && credentials.password) {
          const fallbackUser: AuthUser = {
            id: `offline-${Date.now()}`,
            email: credentials.email || `${detectedRole}@cohen.edu`,
            username: credentials.username || detectedRole,
            name: `${detectedRole.charAt(0).toUpperCase() + detectedRole.slice(1)} User`,
            role: detectedRole,
          };
          const fallbackTokens: AuthTokens = {
            accessToken: `offline-token-${Date.now()}`,
          };

          await authStorage.saveTokens(fallbackTokens.accessToken);
          await authStorage.saveUser(fallbackUser);

          setUser(fallbackUser);
          setAccessToken(fallbackTokens.accessToken);

          return {
            success: true,
            user: fallbackUser,
            tokens: fallbackTokens,
          };
        }
      }

      return result;
    } catch (error) {
      console.warn("[AuthContext] Error during login:", error);
      return {
        success: false,
        error: "An unexpected error occurred during login.",
      };
    }
  };

  /**
   * Directly sets session (used after custom auth / OTP flows)
   */
  const setSession = async (newUser: AuthUser, tokens?: AuthTokens): Promise<void> => {
    const normalizedRole = normalizeUserRole(newUser.role);
    const userToSave: AuthUser = {
      ...newUser,
      role: normalizedRole,
    };

    if (tokens?.accessToken) {
      await authStorage.saveTokens(tokens.accessToken, tokens.refreshToken);
      setAccessToken(tokens.accessToken);
    }
    await authStorage.saveUser(userToSave);
    setUser(userToSave);
  };

  /**
   * Updates existing authenticated user data partially and persists it.
   */
  const updateUser = async (partialData: Partial<AuthUser>): Promise<void> => {
    if (!user) return;
    const updatedUser: AuthUser = {
      ...user,
      ...partialData,
    };
    await authStorage.saveUser(updatedUser);
    setUser(updatedUser);
  };

  /**
   * Refreshes the active session token
   */
  const refreshSession = async (): Promise<boolean> => {
    const newToken = await authService.refreshToken();
    if (newToken) {
      setAccessToken(newToken);
      return true;
    }
    return false;
  };

  /**
   * Explicit user logout.
   * Completely clears credentials, tokens, session and resets state.
   */
  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn("[AuthContext] Error during logout:", error);
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  };

  const userRole: UserRole | null = user ? normalizeUserRole(user.role) : null;
  const isAuthenticated = !!user && !!accessToken;

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole,
        accessToken,
        isAuthenticated,
        isLoggedIn: isAuthenticated,
        isLoading,
        login,
        setSession,
        updateUser,
        logout,
        restoreSession,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
