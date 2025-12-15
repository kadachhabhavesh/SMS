import { Schema, model, Types } from "mongoose";

const FlatSchema = new Schema(
  {
    societyId: { type: Types.ObjectId, ref: "societies", index: true },
    wingId: { type: Types.ObjectId, ref: "wings" },

    flatNumber: { type: String, required: true }, 
    floor: Number,
    type: String,
    areaSqFt: Number,
    maintenanceAmount: Number,

    owners: [{
      userId: { type: Types.ObjectId, ref: "users" },
      isPrimary: { type: Boolean, default: false },
      since: Date
    }],

    tenants: [{
      userId: { type: Types.ObjectId, ref: "users" },
      isActive: { type: Boolean, default: true },
      from: Date,
      to: Date
    }],

    parkingSlots: [{
      number: String,
      type: { type: String, enum: ["CAR", "BIKE", "OTHER"] }
    }],

    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

FlatSchema.index(
  { societyId: 1, flatNumber: 1 },
  { unique: true }
);

export const FlatModel = model("flats", FlatSchema);
