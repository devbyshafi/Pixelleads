export const ROLE = {
  OWNER: "OWNER",
  ADMIN: "ADMIN",
  OPS: "OPS",
  SALES: "SALES",
  FINANCE: "FINANCE",
  CUSTOMER: "CUSTOMER",
};

export const ADMIN_ROLES = [ROLE.OWNER, ROLE.ADMIN, ROLE.OPS, ROLE.SALES, ROLE.FINANCE];
export const API_SCOPE = {
  PROFILE_READ: "profile:read",
  ORDERS_READ: "orders:read",
  DOWNLOADS_READ: "downloads:read",
  TOKENS_MANAGE: "tokens:manage",
  ADMIN_USERS: "admin:users",
  ADMIN_CATALOG: "admin:catalog",
  ADMIN_ORDERS: "admin:orders",
  ADMIN_TRAFFIC: "admin:traffic",
};

export const USER_SCOPES = [
  API_SCOPE.PROFILE_READ,
  API_SCOPE.ORDERS_READ,
  API_SCOPE.DOWNLOADS_READ,
  API_SCOPE.TOKENS_MANAGE,
];

export const ADMIN_SCOPES = [
  API_SCOPE.ADMIN_USERS,
  API_SCOPE.ADMIN_CATALOG,
  API_SCOPE.ADMIN_ORDERS,
  API_SCOPE.ADMIN_TRAFFIC,
];

const ALL_SCOPES = [...USER_SCOPES, ...ADMIN_SCOPES];

export function normalizeRoles(assignments = []) {
  return assignments.map((assignment) => assignment.role || assignment).filter(Boolean);
}

export function hasRole(assignments, role) {
  return normalizeRoles(assignments).includes(role);
}

export function hasAnyRole(assignments, roles) {
  const normalized = normalizeRoles(assignments);
  return roles.some((role) => normalized.includes(role));
}

export function normalizeScopes(scopes = []) {
  return [...new Set((scopes || []).map((scope) => String(scope || "").trim()).filter((scope) => ALL_SCOPES.includes(scope)))];
}

export function scopesForRoles(assignments = []) {
  const roles = normalizeRoles(assignments);
  const scopes = [...USER_SCOPES];

  if (hasAnyRole(roles, ADMIN_ROLES)) {
    scopes.push(...ADMIN_SCOPES);
  }

  return normalizeScopes(scopes);
}

export function hasAllScopes(scopes = [], requiredScopes = []) {
  if (!requiredScopes || requiredScopes.length === 0) {
    return true;
  }

  const normalizedScopes = normalizeScopes(scopes);
  return requiredScopes.every((scope) => normalizedScopes.includes(scope));
}
