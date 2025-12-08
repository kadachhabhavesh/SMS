export interface AddSocietyInput {
  societyId: string;
  role: "SOCIETY_ADMIN" | "RESIDENT";
}

export interface AssignFlatInput {
  societyId: string;
  flatId: string;
}

export interface UpdateUserProfileInput {
  name?: string;
  email?: string;
}
