import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserSociety {
  societyId: mongoose.Types.ObjectId;
  role: "SOCIETY_ADMIN" | "RESIDENT";
  flatIds: mongoose.Types.ObjectId[];
}

export interface IOtp {
  otp: string;
  expiresAt: Date;
  attempts: number;
}

export interface IUser extends Document {
  name: string;
  phone?: string;
  email?: string;
  emailVerified: boolean;
  otp?: IOtp;
  passwordHash?: string;
  role: "SUPER_ADMIN" | "USER";
  societies: IUserSociety[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSocietySchema = new Schema<IUserSociety>(
  {
    societyId: { type: Schema.Types.ObjectId, ref: "Society" },
    role: { type: String, enum: ["SOCIETY_ADMIN", "RESIDENT"] },
    flatIds: [{ type: Schema.Types.ObjectId, ref: "Flat" }],
  },
  { _id: false }
);
const OtpSchema = new Schema<IOtp>(
  {
    otp: String,
    expiresAt: Date,
    attempts: { type: Number, default: 0 },
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    phone: { type: String, index: true },
    email: { type: String, index: true, unique: true },
    emailVerified: { type: Boolean, default: false },
    otp: OtpSchema,
    passwordHash: { type: String },
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "USER"],
      required: true,
      default: "USER",
    },
    societies: [UserSocietySchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const UserModel: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
