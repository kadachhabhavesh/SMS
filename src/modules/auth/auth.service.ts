import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserModel } from "../user/user.model";
import { sendEmail } from "@notifications/email.service";
import crypto from "crypto";
import { OTPFor } from "@constants/common";

export class AuthService {
  static generateTokenResponse(user: any) {
    const token = jwt.sign(
      {
        userId: user._id,
        globalRole: user.role,
        societies: user.societies,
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
        societies: user.societies,
      },
    };
  }

  static async register(
    name: string,
    phone: string,
    email?: string,
    password?: string,
    role?: string
  ) {
    const existing = await UserModel.findOne({ email });
    if (existing) throw new Error("Email already exists");

    let passwordHash = undefined;

    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    const user = await UserModel.create({
      name,
      phone,
      email,
      passwordHash,
      role: role || "USER",
      societies: [],
    });

    return user;
  }

  static async login(email: string, password: string) {
    const normalizedEmail = email.toLowerCase().trim();

    const user = await UserModel.findOne({ email: normalizedEmail });

    if (!user || !user.passwordHash) {
      throw new Error("Invalid credentials");
    }

    if (!user.emailVerified) {
      throw new Error("Email address is not verified");
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    const token = this.generateTokenResponse(user);

    return {
      token,
      user,
    };
  }

  static async sendEmailOtp(email: string, otpFor = OTPFor.EMAIL_VERIFICATION) {
    const user = await UserModel.findOne({ email });

    if (!user) {
      throw new Error("If the email exists, an OTP has been sent.");
    }

    if (user.otp?.expiresAt && user.otp.expiresAt > new Date()) {
      throw new Error("OTP already sent. Please wait.");
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    user.otp = {
      otp: hashedOtp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 min
      attempts: 0,
    };

    try {
      await user.save();

      await sendEmail(
        email,
        OTPFor.EMAIL_VERIFICATION === otpFor
          ? "Your Email Verification Code"
          : "Reset Password OTP",
        `<h2>Your OTP is <strong>${otp}</strong></h2>`
      );
    } catch (error) {
      user.otp = undefined;
      await user.save();
      throw new Error("Failed to send OTP");
    }
  }

  static async verifyEmailOtp(
    email: string,
    otp: string,
    otpFor = OTPFor.EMAIL_VERIFICATION
  ) {
    const user = await UserModel.findOne({ email });

    if (!user || !user.otp) {
      throw new Error("Invalid or expired OTP");
    }

    if (user.otp.expiresAt < new Date()) {
      await user.updateOne({ $unset: { otp: "" } });
      throw new Error("Invalid or expired OTP");
    }

    if (user.otp.attempts >= 5) {
      throw new Error("Too many attempts. Try again later.");
    }

    const hashedInputOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const isValid = await crypto.timingSafeEqual(
      Buffer.from(user.otp.otp, "hex"),
      Buffer.from(hashedInputOtp, "hex")
    );
    if (!isValid) {
      await user.updateOne({
        $inc: { "otp.attempts": 1 },
      });
      throw new Error("Invalid or expired OTP");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT configuration error");
    }

    let responseObject = {};

    if (otpFor == OTPFor.EMAIL_VERIFICATION) {
      const updatedUser = await UserModel.findOneAndUpdate(
        { email },
        {
          emailVerified: true,
          $unset: { otp: "" },
        },
        { new: true }
      );
      if (!updatedUser) {
        throw new Error("Verification failed");
      }
      const token = jwt.sign(
        {
          userId: updatedUser._id,
          globalRole: updatedUser.role,
          societies: updatedUser.societies,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      responseObject = {
        token,
        user: updatedUser,
      };
    } else {
      await user.updateOne({ $unset: { otp: "" } });

      const resetToken = jwt.sign(
        { userId: user._id, purpose: "RESET_PASSWORD" },
        process.env.JWT_SECRET!,
        { expiresIn: "5m" }
      );

      responseObject = {
        token: resetToken,
      };
    }
    return responseObject;
  }

  static async forgotPasswordReset(resetToken: string, newPassword: string) {
    let payload: any;

    try {
      payload = jwt.verify(resetToken, process.env.JWT_SECRET!);
    } catch {
      throw new Error("Invalid or expired reset token");
    }

    if (payload.purpose !== "RESET_PASSWORD") {
      throw new Error("Invalid reset token");
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await UserModel.findByIdAndUpdate(payload.userId, {
      passwordHash,
    });

    return;
  }
}
