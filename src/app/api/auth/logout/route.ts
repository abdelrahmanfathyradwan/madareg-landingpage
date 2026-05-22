import { COOKIE_NAME } from "@/lib/auth";

export async function POST() {
  const response = Response.json(
    { success: true, message: "تم تسجيل الخروج بنجاح" },
    { status: 200 }
  );

  response.headers.set(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0`
  );

  return response;
}
