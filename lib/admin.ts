export const TEMP_ADMIN_CREDENTIALS = {
  email: 'admin@independents.ke',
  password: 'Independents2027!',
  displayName: 'Temporary Admin',
} as const;

export const LOCKED_MINIMAL_ROUTES = ['/i-government', '/aspirants', '/portal', '/join'] as const;

export function verifyAdminCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === TEMP_ADMIN_CREDENTIALS.email.toLowerCase() &&
    password === TEMP_ADMIN_CREDENTIALS.password
  );
}

export function isRouteLockedInMinimalView(pathname: string, minimalView: boolean): boolean {
  if (!minimalView) return false;
  return LOCKED_MINIMAL_ROUTES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}
