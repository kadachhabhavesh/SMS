import fs from "fs";
import csv from "csv-parser";
import { WingModel } from "@modules/wing/models/wing.model";
import { FlatModel } from "@modules/flat/models/flat.model";
import { SocietyModel } from "./society.model";
import {
  AddWingsInput,
  CreateSocietyInput,
  SocietyStatus,
  UpdateMaintenanceConfigInput,
  UpdateModulesInput,
} from "./society.types";
import mongoose from "mongoose";
import { UserModel } from "@modules/user/user.model";
import { GLOBAL_ROLES } from "@constants/roles";

export class SocietyService {
  static async createSociety(input: CreateSocietyInput) {
    return SocietyModel.create({
      ...input,
      isActive: true,
      status: input.status || SocietyStatus.TRIAL,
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

  static async updatePrimaryAdmin(societyId: string, userId: string) {
    // Validate society
    const society = await SocietyModel.findById(societyId);
    if (!society) {
      throw new Error("Society not found");
    }

    // Validate user
    const user = await UserModel.findById(userId);
    if (!user || !user.isActive) {
      throw new Error("Invalid or inactive user");
    }

    // Ensure user has platform access
    if (user.role !== GLOBAL_ROLES.USER) {
      throw new Error("Only USER role can be assigned as society admin");
    }

    // Ensure user is linked to this society (or add them)
    const existingLink = user.societies.find(
      (s) => s.societyId.toString() === societyId
    );

    if (!existingLink) {
      user.societies.push({
        societyId: new mongoose.Types.ObjectId(societyId),
        role: "SOCIETY_ADMIN",
        flatIds: [],
      });
    } else {
      existingLink.role = "SOCIETY_ADMIN";
    }

    await user.save();

    // Update society primary admin
    society.primaryAdminUserId = user._id;
    await society.save();

    return society;
  }

  static async createWings(societyId: string, input: AddWingsInput) {
    const inserted: any[] = [],
      skipped: any[] = [];

    for (const { name, floors, flats, isActive } of input.wings) {
      try {
        await WingModel.create({
          societyId,
          name,
          floors,
          flats,
          isActive: isActive || true,
        });
        inserted.push({ name, floors, flats, isActive });
      } catch {
        skipped.push({
          name,
          floors,
          flats,
          isActive,
          message: "Already available",
        });
      }
    }

    return { inserted, skipped };
  }

  static async uploadWingsCSV(societyId: string, filePath: string) {
    const rows: any[] = [];

    await new Promise<void>((resolve) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => rows.push(row))
        .on("end", resolve);
    });

    const inserted = [],
      skipped = [];

    for (const r of rows) {
      try {
        await WingModel.create({
          societyId,
          name: r.name,
          floors: r.floors,
          flats: r.flats,
          isActive: r.isActive || true,
        });
        inserted.push(r);
      } catch {
        skipped.push(r);
      }
    }

    return { inserted, skipped };
  }

  static async uploadFlatsCSV(societyId: string, filePath: string) {
    const rows: any[] = [];
    const skipped: any[] = [];
    let inserted: any[] = [];

    await new Promise<void>((resolve) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => rows.push(row))
        .on("end", resolve);
    });

    for (let i = 0; i < rows.length; i++) {
      console.log("-----------");

      const r = rows[i];

      const wing = await WingModel.findOne({
        societyId,
        name: r.wingName,
      });

      if (!wing) {
        skipped.push({
          row: i + 1,
          message: `Wing ${r.wingName} does not exist`,
        });
        continue;
      }

      try {
        await FlatModel.create({
          societyId,
          wingId: wing._id,
          flatNumber: r.flatNumber,
          floor: Number(r.floor),
          type: r.type,
          areaSqFt: Number(r.areaSqFt),
          isActive: true,
        });

        inserted.push(r);
      } catch {
        skipped.push({
          row: i + 1,
          message: `Duplicate flatNumber ${r.flatNumber}`,
        });
      }
    }

    if (skipped.length) {
      throw {
        skipped,
      };
    }

    return { inserted, errors: [] };
  }

  static async createFlat(societyId: string, payload: any) {
    const { wingId, flatNumber, floor, type, areaSqFt, maintenanceAmount } =
      payload;

    const wing = await WingModel.findOne({
      _id: wingId,
      societyId,
    });

    if (!wing) {
      throw new Error("Wing does not belong to this society");
    }

    const flat = await FlatModel.create({
      societyId,
      wingId,
      flatNumber,
      floor,
      ...(type ? { type } : {}),
      ...(areaSqFt ? { areaSqFt } : {}),
      ...(maintenanceAmount ? { maintenanceAmount } : {}),
      isActive: true,
    });

    return flat;
  }

  static async updateWing(
    societyId: string,
    wingId: string,
    payload: {
      name?: string;
      isActive?: boolean;
      floors?: number;
      flats?: number;
    }
  ) {
    const wing = await WingModel.findOne({
      _id: wingId,
      societyId,
    });

    if (!wing) {
      throw new Error("Wing not found for this society");
    }

    if (payload.name && payload.name !== wing.name) {
      const exists = await WingModel.findOne({
        societyId,
        name: payload.name,
        _id: { $ne: wingId },
      });

      if (exists) {
        throw new Error(`Wing with name ${payload.name} already exists`);
      }
    }

    if (payload.name !== undefined) wing.name = payload.name;
    if (payload.isActive !== undefined) wing.isActive = payload.isActive;
    if (payload.floors !== undefined) wing.floors = payload.floors;
    if (payload.flats !== undefined) wing.flats = payload.flats;

    await wing.save();

    return wing;
  }

  static async updateFlat(societyId: string, flatId: string, payload: any) {
    const flat = await FlatModel.findOne({
      _id: flatId,
      societyId,
    });

    if (!flat) {
      throw new Error("Flat not found for this society");
    }

    // If wingId is changing, validate new wing
    if (payload.wingId && payload.wingId !== flat.wingId?.toString()) {
      const wing = await WingModel.findOne({
        _id: payload.wingId,
        societyId,
      });

      if (!wing) {
        throw new Error("Target wing does not belong to this society");
      }

      flat.wingId = payload.wingId;
    }

    // If flatNumber changes, ensure uniqueness within society
    if (payload.flatNumber && payload.flatNumber !== flat.flatNumber) {
      const exists = await FlatModel.findOne({
        societyId,
        flatNumber: payload.flatNumber,
        _id: { $ne: flatId },
      });

      if (exists) {
        throw new Error(`Flat ${payload.flatNumber} already exists`);
      }

      flat.flatNumber = payload.flatNumber;
    }

    // Update other allowed fields
    if (payload.floor !== undefined) flat.floor = payload.floor;
    if (payload.type !== undefined) flat.type = payload.type;
    if (payload.areaSqFt !== undefined) flat.areaSqFt = payload.areaSqFt;
    if (payload.maintenanceAmount !== undefined)
      flat.maintenanceAmount = payload.maintenanceAmount;
    if (payload.isActive !== undefined) flat.isActive = payload.isActive;

    await flat.save();

    return flat;
  }

  static async addOwners(societyId: string, flatId: string, payload: any) {
    const { owners } = payload;

    // Validate flat
    const flat = await FlatModel.findOne({ _id: flatId, societyId });
    if (!flat) throw new Error("Flat not found");

    // Validate primary owner rule
    const primaryCount = owners.filter((o: any) => o.isPrimary).length;
    if (primaryCount > 1) {
      throw new Error("Only one primary owner is allowed");
    }

    // Validate users exist
    const userIds = owners.map((o: any) => o.userId);
    const userCount = await UserModel.countDocuments({
      _id: { $in: userIds },
    });
    if (userCount !== userIds.length) {
      throw new Error("One or more users do not exist in database");
    }

    // Replace flat owners
    flat.owners = owners.map((o: any) => ({
      userId: new mongoose.Types.ObjectId(o.userId),
      isPrimary: o.isPrimary ?? false,
      since: o.since ? new Date(o.since) : new Date(),
    }));

    await flat.save();

    // NEW: sync users → societies
    for (const owner of flat.owners) {
      const user = await UserModel.findById(owner.userId);
      if (!user) continue;

      const existing = user.societies.find(
        (s) => s.societyId.toString() === societyId
      );

      if (!existing) {
        user.societies.push({
          societyId: new mongoose.Types.ObjectId(societyId),
          role: "RESIDENT",
          flatIds: [flat._id],
        });
      } else {
        // ensure flat is linked
        if (
          !existing.flatIds.some((id) => id.toString() === flat._id.toString())
        ) {
          existing.flatIds.push(flat._id);
        }
      }

      await user.save();
    }

    return flat.owners;
  }

  static async addTenant(societyId: string, flatId: string, payload: any) {
    const { tenant } = payload;

    const flat = await FlatModel.findOne({ _id: flatId, societyId });
    if (!flat) throw new Error("Flat not found");

    const userExists = await UserModel.exists({ _id: tenant.userId });
    if (!userExists) throw new Error("User does not exist");

    flat.tenants.forEach((t) => (t.isActive = false));

    flat.tenants.push({
      userId: new mongoose.Types.ObjectId(tenant.userId),
      isActive: true,
      from: tenant.from ? new Date(tenant.from) : new Date(),
      to: tenant.to ? new Date(tenant.to) : undefined,
    });

    await flat.save();
    return flat.tenants;
  }
}
