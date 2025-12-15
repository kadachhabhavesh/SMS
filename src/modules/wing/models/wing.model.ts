import { Schema, model, Types } from "mongoose";

const WingSchema = new Schema(
  {
    societyId: { type: Types.ObjectId, ref: "societies", index: true },
    name: { type: String, required: true },
    floors: Number,
    flats: Number,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

WingSchema.index({ societyId: 1, name: 1 }, { unique: true });

export const WingModel = model("wings", WingSchema);