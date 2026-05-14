import { getAdminAuthInstance } from "./admin";

export async function verifyIdToken(idToken: string): Promise<string | null> {
  try {
    const adminAuth = getAdminAuthInstance();
    const decoded = await adminAuth.verifyIdToken(idToken);
    return decoded.uid;
  } catch {
    return null;
  }
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}
