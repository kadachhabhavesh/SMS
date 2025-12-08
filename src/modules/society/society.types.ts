export interface CreateSocietyInput {
  name: string;
  code: string;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  modules?: string[];
}

export interface UpdateMaintenanceConfigInput {
  billingCycle?: "MONTHLY" | "QUARTERLY" | "YEARLY";
  billingDayOfMonth?: number;
  lateFeeType?: "NONE" | "FIXED" | "PERCENTAGE";
  lateFeeValue?: number;
}

export interface UpdateModulesInput {
  modules: string[];
}
