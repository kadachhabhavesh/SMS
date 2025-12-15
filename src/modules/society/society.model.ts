import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISociety extends Document {
  name: string;
  code: string;
  logoUrl?: string;
  status: string

  address: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };


  bankDetails: {
    accountName?: string;
    accountNumber?: string;
    ifsc?: string;
    bankName?: string;
    upiId?: string;
  };

  maintenanceConfig: {
    billingCycle: "MONTHLY" | "QUARTERLY" | "YEARLY";
    billingDayOfMonth: number;
    lateFeeType: "NONE" | "FIXED" | "PERCENTAGE";
    lateFeeValue?: number;
  };

  modules: string[];

  primaryAdminUserId?: mongoose.Types.ObjectId;

  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SocietySchema = new Schema<ISociety>(
  {
    name: { type: String, required: true },

    code: { type: String, unique: true },

    status: {
      type: String,
      enum: ["TRIAL", "SUBSCRIPTION"],
      default: "TRIAL"
    },

    address: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: "India" }
    },

    logoUrl: String,

    bankDetails: {
      accountName: String,
      accountNumber: String,
      ifsc: String,
      bankName: String,
      upiId: String
    },

    maintenanceConfig: {
      billingCycle: {
        type: String,
        enum: ["MONTHLY", "QUARTERLY", "YEARLY"],
        default: "MONTHLY"
      },
      billingDayOfMonth: { type: Number, default: 1 },
      lateFeeType: {
        type: String,
        enum: ["NONE", "FIXED", "PERCENTAGE"],
        default: "NONE"
      },
      lateFeeValue: Number
    },

    modules: [
      {
        type: String,
        enum: [
          "CORE",
          "MAINTENANCE",
          "COMPLAINTS",
          "NOTICES",
          "EVENTS",
          "POLLS",
          "DIRECTORY",
          "DOCUMENTS",
          "FACILITY_BOOKING",
          "SECURITY",
          "FINANCE",
          "AI_SMART",
          "COMMUNICATION_ADDONS"
        ]
      }
    ],

    primaryAdminUserId: { type: Schema.Types.ObjectId, ref: "User" },

    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const SocietyModel: Model<ISociety> =
  mongoose.models.Society || mongoose.model<ISociety>("Society", SocietySchema);
