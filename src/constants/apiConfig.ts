/**
 * API Configuration for Cohen International School ERP
 */

export const API_CONFIG = {
  // Base URL for the Node.js + Express backend
  // In development, this points to the local or hosted backend server
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || "https://api.coheninternationalschool.com/api/v1",

  // Timeout in milliseconds
  TIMEOUT_MS: 15000,

  // Endpoints
  ENDPOINTS: {
    AUTH: {
      LOGIN: "/auth/login",
      REFRESH: "/auth/refresh-token",
      LOGOUT: "/auth/logout",
      PROFILE: "/auth/me",
    },
  },
};

