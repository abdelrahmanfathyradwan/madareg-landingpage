import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "madarej-admin-secret-key-2025-change-in-production";
const COOKIE_NAME = "admin_token";
const TOKEN_EXPIRY = "7d";

export { COOKIE_NAME };

export function signToken(payload: { username: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

export function verifyToken(token: string): { username: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
    return decoded;
  } catch {
    return null;
  }
}
