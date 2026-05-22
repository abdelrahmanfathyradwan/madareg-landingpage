import { NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Registration from "@/lib/models/Registration";
import { requireAdmin, unauthorizedResponse } from "@/lib/adminAuth";

const VALID_STATUSES = ["جديد", "تم التواصل", "تم التسجيل"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return unauthorizedResponse();
  }

  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return Response.json(
        { success: false, message: "حالة التسجيل غير صالحة" },
        { status: 400 }
      );
    }

    const registration = await Registration.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!registration) {
      return Response.json(
        { success: false, message: "التسجيل غير موجود" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "تم تحديث حالة التسجيل بنجاح",
      data: registration,
    });
  } catch (error) {
    console.error("Update status error:", error);
    return Response.json(
      { success: false, message: "حدث خطأ أثناء تحديث الحالة" },
      { status: 500 }
    );
  }
}
