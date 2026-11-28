import { z } from 'zod';
import { BUDGETS, FEATURES, MAX_ESTIMATE_FEATURES, PROJECT_TYPES } from './estimator.rules';

const typeIds = PROJECT_TYPES.map((t) => t.id) as [string, ...string[]];
const featureIds = FEATURES.map((f) => f.id) as [string, ...string[]];
const budgetIds = BUDGETS.map((b) => b.id) as [string, ...string[]];

export const previewSchema = z.object({
  type: z.enum(typeIds),
  features: z.array(z.enum(featureIds)).max(MAX_ESTIMATE_FEATURES).default([]),
  budget: z.enum(budgetIds).nullable().optional(),
});

export const submitSchema = previewSchema.extend({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(10).max(15),
  turnstileToken: z.string().min(1, 'Security check failed'),
});
