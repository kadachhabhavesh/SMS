export interface JwtPayload {
  userId: string;
  globalRole: string;
  societyId?: string;
}
