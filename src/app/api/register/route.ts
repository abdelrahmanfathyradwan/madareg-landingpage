import { NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Registration from "@/lib/models/Registration";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { studentName, studentAge, phone, location, notes } = body;

    // Validation
    if (!studentName || !studentAge || !phone || !location) {
      return Response.json(
        {
          success: false,
          message: "يرجى ملء جميع الحقول المطلوبة",
        },
        { status: 400 }
      );
    }

    if (typeof studentName !== "string" || studentName.trim().length < 2) {
      return Response.json(
        {
          success: false,
          message: "اسم الطالب يجب أن يكون حرفين على الأقل",
        },
        { status: 400 }
      );
    }

    const age = Number(studentAge);
    if (isNaN(age) || age < 9 || age > 99) {
      return Response.json(
        {
          success: false,
          message: "يرجى إدخال عمر صحيح (9 سنوات فما فوق)",
        },
        { status: 400 }
      );
    }

    if (typeof phone !== "string" || phone.trim().length < 8) {
      return Response.json(
        {
          success: false,
          message: "يرجى إدخال رقم هاتف صحيح",
        },
        { status: 400 }
      );
    }

    if (typeof location !== "string" || location.trim().length < 2) {
      return Response.json(
        {
          success: false,
          message: "يرجى إدخال المكان",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const registration = await Registration.create({
      studentName: studentName.trim(),
      studentAge: age,
      phone: phone.trim(),
      location: location.trim(),
      notes: notes?.trim() || "",
    });

    return Response.json(
      {
        success: true,
        message: "تم استلام طلب التسجيل بنجاح",
        data: {
          id: registration._id,
          studentName: registration.studentName,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Registration error:", error);

    if (error instanceof Error && error.name === "ValidationError") {
      const mongooseError = error as { errors?: Record<string, { message: string }> };
      const messages = Object.values(mongooseError.errors || {})
        .map((err) => err.message)
        .join("، ");
      return Response.json(
        {
          success: false,
          message: messages || "بيانات غير صحيحة",
        },
        { status: 400 }
      );
    }

    return Response.json(
      {
        success: false,
        message: "حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى",
      },
      { status: 500 }
    );
  }
}
