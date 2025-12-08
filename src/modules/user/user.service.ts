import mongoose from "mongoose";
import { UserModel } from "./user.model";
import { AddSocietyInput, AssignFlatInput, UpdateUserProfileInput } from "./user.types";

export class UserService {
  
  static async getProfile(userId: string) {
    return UserModel.findById(userId).lean();
  }

  static async updateProfile(userId: string, data: UpdateUserProfileInput) {
    return UserModel.findByIdAndUpdate(userId, data, { new: true });
  }

  static async addSociety(userId: string, input: AddSocietyInput) {
    const user = await UserModel.findById(userId);
    if (!user) throw new Error("User not found");

    const exists = user.societies.some(s => s.societyId.toString() === input.societyId);

    if (exists) throw new Error("User already mapped to this society");

    user.societies.push({
      societyId: new mongoose.Types.ObjectId(input.societyId),
      role: input.role,
      flatIds: []
    });

    await user.save();
    return user;
  }

  static async assignFlat(userId: string, input: AssignFlatInput) {
    const user = await UserModel.findById(userId);
    if (!user) throw new Error("User not found");

    const societyEntry = user.societies.find(
      (s) => s.societyId.toString() === input.societyId
    );

    if (!societyEntry) throw new Error("User not part of this society");

    if (!societyEntry.flatIds.some(id => id.toString() === input.flatId)) {
      societyEntry.flatIds.push(input.flatId as any);
    }

    await user.save();
    return user;
  }

  static async getSocietyMembers(societyId: string) {
    return UserModel.find({ "societies.societyId": societyId })
      .select("name phone email societies")
      .lean();
  }
}
