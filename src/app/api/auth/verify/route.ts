import { cookies } from "next/headers";
import { COOKIE_NAME, verifyToken } from "@/lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) {
      return Response.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return Response.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return Response.json(
      { authenticated: true, username: decoded.username },
      { status: 200 }
    );
  } catch {
    return Response.json(
      { authenticated: false },
      { status: 401 }
    );
  }
}
