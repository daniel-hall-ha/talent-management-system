import { z } from 'zod';
import { trackerStatus, webLink } from '../events/assignment.helpers.js';

export const trackerUpdateInput = z.object({
  submissionDate: z.union([z.iso.date(), z.literal('')]).optional(),
  publishingDate: z.union([z.iso.date(), z.literal('')]).optional(),
  status: trackerStatus,
  links: z.array(webLink).max(20),
});
export type TrackerUpdateInput = z.infer<typeof trackerUpdateInput>;
