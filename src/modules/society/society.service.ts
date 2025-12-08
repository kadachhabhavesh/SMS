import { SocietyModel } from "./society.model";
import {
  CreateSocietyInput,
  UpdateMaintenanceConfigInput,
  UpdateModulesInput,
} from "./society.types";

export class SocietyService {
  static async createSociety(input: CreateSocietyInput) {
    return SocietyModel.create({
      ...input,
      isActive: true,
    });
  }

  static async getAllSocieties() {
    return SocietyModel.find().lean();
  }

  static async getSocietyById(id: string) {
    return SocietyModel.findById(id).lean();
  }

  static async updateMaintenanceConfig(
    id: string,
    input: UpdateMaintenanceConfigInput
  ) {
    return SocietyModel.findByIdAndUpdate(
      id,
      { maintenanceConfig: input },
      { new: true }
    );
  }

  static async updateModules(id: string, input: UpdateModulesInput) {
    return SocietyModel.findByIdAndUpdate(
      id,
      { modules: input.modules },
      { new: true }
    );
  }

  static async updatePrimaryAdmin(id: string, userId: string) {
    return SocietyModel.findByIdAndUpdate(
      id,
      { primaryAdminUserId: userId },
      { new: true }
    );
  }
}
