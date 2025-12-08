import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 5000,
  MONGO_URI: process.env.MONGO_URI || "",
  JWT_SECRET: process.env.JWT_SECRET || "b977b78a551eee5ba5eaac4fab4ba8c74851af016aaddc44366579eea0aeb9e4",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d"
};
