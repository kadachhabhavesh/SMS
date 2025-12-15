import fs from "fs";
import csv from "csv-parser";
import { WingModel } from "@modules/wing/models/wing.model";
import { FlatModel } from "@modules/flat/models/flat.model";
import { SocietyModel } from "./society.model";
import {
  AddWingsInput,
  AddWingType,
  CreateSocietyInput,
  SocietyStatus,
  UpdateMaintenanceConfigInput,
  UpdateModulesInput,
} from "./society.types";
import mongoose from "mongoose";
import { logger } from "@config/logger";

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

  static async updatePrimaryAdmin(id: string, userId: string) {
    return SocietyModel.findByIdAndUpdate(
      id,
      { primaryAdminUserId: userId },
      { new: true }
    );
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

    // update wing stats
    const flatCounts = await FlatModel.aggregate([
      {
        $match: {
          societyId: new mongoose.Types.ObjectId(societyId),
        },
      },
      {
        $group: {
          _id: "$wingId",
          count: { $sum: 1 },
        },
      },
    ]);

    // update each wing with correct flat count
    for (const item of flatCounts) {
      await WingModel.updateOne(
        { _id: item._id },
        { $set: { flats: item.count } }
      );
    }

    if (skipped.length) {
      throw {
        skipped,
      };
    }

    return { inserted, errors: [] };
  }

  static async createFlat(
    societyId: string,
    payload: any
  ) {
    const { wingId, flatNumber, floor, type, areaSqFt, maintenanceAmount } = payload;

    const wing = await WingModel.findOne({
      _id: wingId,
      societyId
    });

    if (!wing) {
      throw new Error("Wing does not belong to this society");
    }

    const flat = await FlatModel.create({
      societyId,
      wingId,
      flatNumber,
      floor,
      ...(type ? {type}:{}),
      ...(areaSqFt ? {areaSqFt}:{}),
      ...(maintenanceAmount ? {maintenanceAmount}:{}),
      isActive: true
    });

    const count = await FlatModel.countDocuments({
      societyId,
      wingId
    });

    await WingModel.updateOne(
      { _id: wingId },
      { $set: { flats: count } }
    );

    return flat;
  }
}
