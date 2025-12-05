import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AuthUserModel } from "./auth.model";
import { RegisterDto, LoginDto } from "./auth.dto";
import { env } from "@config/env";

export class AuthService {
  static async register(data: RegisterDto) {
    const existing = await AuthUserModel.findOne({ email: data.email });
    if (existing) {
      const error: any = new Error("User already exists with this email");
      error.statusCode = 400;
      throw error;
    }

    const hashed = await bcrypt.hash(data.password, 10);

    const user = await AuthUserModel.create({
      name: data.name,
      email: data.email,
      password: hashed,
      role: data.role || "RESIDENT",
      societyId: data.societyId
    });

    const token = this.generateToken(user._id.toString(), user.role, user.societyId?.toString());

    return { user, token };
  }

  static async login(data: LoginDto) {
    const user = await AuthUserModel.findOne({ email: data.email });
    if (!user) {
      const error: any = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) {
      const error: any = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    const token = this.generateToken(user._id.toString(), user.role, user.societyId?.toString());

    return { user, token };
  }

  private static generateToken(userId: string, role: string, societyId?: string) {
    return jwt.sign(
      { userId, role, societyId },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );
  }
}
