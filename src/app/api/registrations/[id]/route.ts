import { NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Registration from "@/lib/models/Registration";
import { requireAdmin, unauthorizedResponse } from "@/lib/adminAuth";

export async function DELETE(
  _request: NextRequest,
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

    const registration = await Registration.findByIdAndDelete(id);

    if (!registration) {
      return Response.json(
        { success: false, message: "التسجيل غير موجود" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "تم حذف التسجيل بنجاح",
    });
  } catch (error) {
    console.error("Delete registration error:", error);
    return Response.json(
      { success: false, message: "حدث خطأ أثناء حذف التسجيل" },
      { status: 500 }
    );
  }
}
