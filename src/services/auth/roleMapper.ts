/**
 * Centralized Role Definition & Mapping
 */

export type UserRole =
  | "admin"
  | "teacher"
  | "parent"
  | "student"
  | "transport"
  | "unknown";

export const USER_ROLES = {
  ADMIN: "admin" as const,
  TEACHER: "teacher" as const,
  PARENT: "parent" as const,
  STUDENT: "student" as const,
  TRANSPORT: "transport" as const,
  UNKNOWN: "unknown" as const,
};

/**
 * Normalizes backend role strings into strongly-typed UserRole.
 * Handles case differences, prefixes like ROLE_, and alias variations.
 */
export function normalizeUserRole(rawRole: string | undefined | null): UserRole {
  if (!rawRole || typeof rawRole !== "string") {
    return USER_ROLES.UNKNOWN;
  }

  const cleaned = rawRole.trim().toLowerCase().replace(/^role_/, "");

  switch (cleaned) {
    case "admin":
    case "administrator":
    case "superadmin":
      return USER_ROLES.ADMIN;

    case "teacher":
    case "faculty":
    case "staff":
    case "instructor":
      return USER_ROLES.TEACHER;

    case "parent":
    case "guardian":
    case "mother":
    case "father":
      return USER_ROLES.PARENT;

    case "student":
    case "pupil":
      return USER_ROLES.STUDENT;

    case "transport":
    case "driver":
    case "bus_driver":
    case "conductor":
      return USER_ROLES.TRANSPORT;

    default:
      console.warn(`[roleMapper] Unrecognized role received from backend: "${rawRole}"`);
      return USER_ROLES.UNKNOWN;
  }
}

/**
 * Formats user role for display
 */
export function formatRoleDisplayName(role: UserRole): string {
  switch (role) {
    case "admin":
      return "Administrator";
    case "teacher":
      return "Teacher";
    case "parent":
      return "Parent / Guardian";
    case "student":
      return "Student";
    case "transport":
      return "Transport Staff";
    default:
      return "User";
  }
}

