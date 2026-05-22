import { NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Registration from "@/lib/models/Registration";
import { requireAdmin, unauthorizedResponse } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return unauthorizedResponse();
  }

  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const location = searchParams.get("location") || "";
    const age = searchParams.get("age") || "";
    const status = searchParams.get("status") || "";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "20", 10);

    // Build filter query
    const filter: Record<string, unknown> = {};

    if (search) {
      filter.$or = [
        { studentName: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (age) {
      filter.studentAge = parseInt(age, 10);
    }

    if (status) {
      filter.status = status;
    }

    const total = await Registration.countDocuments(filter);
    const registrations = await Registration.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    // Get distinct locations for filter dropdown
    const locations = await Registration.distinct("location");

    return Response.json({
      success: true,
      data: registrations,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      filters: {
        locations,
      },
    });
  } catch (error) {
    console.error("Fetch registrations error:", error);
    return Response.json(
      { success: false, message: "حدث خطأ أثناء جلب البيانات" },
      { status: 500 }
    );
  }
}
