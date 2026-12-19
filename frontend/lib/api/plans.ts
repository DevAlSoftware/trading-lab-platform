import { PLAN_CATALOG } from "@/lib/mocks/plans";

export type PlanId = "marinero" | "navegante" | "capitan";

export interface Plan {
  id: PlanId;
  name: string;
  summary: string;
  price: string;
  monthly: boolean;
  includes: string;
  cta: { label: string; href: string };
  badge?: string;
  recommended?: boolean;
}

export interface PlanFeature {
  name: string;
  values: Record<PlanId, string>;
}

export interface PlanCatalog {
  plans: Plan[];
  features: PlanFeature[];
}

// Simulado: cuando exista el backend de planes, solo cambia esta función.
export async function getPlanCatalog(): Promise<PlanCatalog> {
  return PLAN_CATALOG;
}
