import mongoose, { Schema, Document, Model } from "mongoose";

export type RegistrationStatus = "جديد" | "تم التواصل" | "تم التسجيل";

export interface IRegistration extends Document {
  studentName: string;
  studentAge: number;
  phone: string;
  location: string;
  notes?: string;
  status: RegistrationStatus;
  createdAt: Date;
}

const RegistrationSchema = new Schema<IRegistration>({
  studentName: {
    type: String,
    required: [true, "اسم الطالب مطلوب"],
    trim: true,
    minlength: [2, "اسم الطالب يجب أن يكون حرفين على الأقل"],
    maxlength: [100, "اسم الطالب طويل جداً"],
  },
  studentAge: {
    type: Number,
    required: [true, "عمر الطالب مطلوب"],
    min: [9, "الحد الأدنى للعمر 9 سنوات"],
    max: [99, "يرجى إدخال عمر صحيح"],
  },
  phone: {
    type: String,
    required: [true, "رقم الهاتف مطلوب"],
    trim: true,
    minlength: [8, "رقم الهاتف غير صحيح"],
    maxlength: [20, "رقم الهاتف غير صحيح"],
  },
  location: {
    type: String,
    required: [true, "المكان مطلوب"],
    trim: true,
    maxlength: [200, "المكان طويل جداً"],
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, "الملاحظات طويلة جداً"],
    default: "",
  },
  status: {
    type: String,
    enum: ["جديد", "تم التواصل", "تم التسجيل"],
    default: "جديد",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Registration: Model<IRegistration> =
  mongoose.models.Registration ||
  mongoose.model<IRegistration>("Registration", RegistrationSchema);

export default Registration;
