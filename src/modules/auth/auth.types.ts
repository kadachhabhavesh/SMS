export interface IAuthUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;       // "SUPER_ADMIN" | "SOCIETY_ADMIN" | "RESIDENT"
  societyId?: string; // optional for super admin
}
