import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import  UserModel from "../auth/auth.model";

export class AuthService {
  static async register(name: string, phone: string, email?: string, password?: string) {
    const existing = await UserModel.findOne({ phone });
    if (existing) throw new Error("User already exists");

    let passwordHash = undefined;

    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    const user = await UserModel.create({
      name,
      phone,
      email,
      passwordHash,
      role: "USER",     
      societies: []
    });

    return this.generateTokenResponse(user);
  }

  static async login(email: string, password?: string) {
    const user = await UserModel.findOne({ email });
    if (!user) throw new Error("User not found");

    if (password && user.passwordHash) {
      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) throw new Error("Invalid password");
    }

    return this.generateTokenResponse(user);
  }

  static generateTokenResponse(user: any) {
    const token = jwt.sign(
      {
        userId: user._id,
        globalRole: user.role,
        societies: user.societies
      },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        societies: user.societies
      }
    };
  }
}
