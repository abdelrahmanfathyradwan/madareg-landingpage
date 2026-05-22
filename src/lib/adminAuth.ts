import { cookies } from "next/headers";
import { COOKIE_NAME, verifyToken } from "./auth";

export async function requireAdmin(): Promise<{ username: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    throw new Error("UNAUTHORIZED");
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    throw new Error("UNAUTHORIZED");
  }

  return decoded;
}

export function unauthorizedResponse() {
  return Response.json(
    { success: false, message: "غير مصرح لك بالوصول" },
    { status: 401 }
  );
}
