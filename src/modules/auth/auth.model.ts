import mongoose, { Document, Model, Schema } from "mongoose";

export interface AuthUserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: string;
  societyId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AuthUserSchema = new Schema<AuthUserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "SOCIETY_ADMIN", "RESIDENT"],
      default: "RESIDENT"
    },
    societyId: { type: Schema.Types.ObjectId, ref: "Society" }
  },
  { timestamps: true }
);

export const AuthUserModel: Model<AuthUserDocument> =
  mongoose.models.AuthUser || mongoose.model<AuthUserDocument>("AuthUser", AuthUserSchema);
