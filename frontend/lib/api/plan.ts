"use client";

// Plan SIMULADO: no hay pagos. Solo en desarrollo se puede cambiar, para probar cada vista.
import { findPlan, type Feature, type Limit, type PlanId, can, limit, PLANS } from "@/lib/plans";
import { useStored, writeStored } from "@/lib/storage";

const KEY = "faro.plan";
const FREE: PlanId = "marinero";

export const canChoosePlan = () => process.env.NODE_ENV === "development";

export const setPlan = (id: PlanId) => writeStored(KEY, id);

export function usePlan() {
  const stored = useStored(KEY);
  const id = (canChoosePlan() && PLANS.find((plan) => plan.id === stored)?.id) || FREE;
  return {
    ...findPlan(id),
    can: (feature: Feature) => can(id, feature),
    limit: (name: Limit) => limit(id, name),
  };
}
