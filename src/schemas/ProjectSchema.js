
import { z } from "zod";

export const projectSchema = z.object({
  name: z
    .string()
    .min(3, "Project name must be at least 3 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  start_date: z
    .string()
    .min(1, "Start date is required"),

  deadline: z
    .string()
    .min(1, "Deadline is required"),

  status: z
    .string()
    .min(1, "Please select a project status"),

  assignedMembers: z
    .array(z.object({
      value: z.number(),
      label: z.string(),
    }))
    .min(1, "Please assign at least one team member"),
}).refine(
  (data) => data.deadline >= data.start_date,
  {
    message: "Deadline cannot be before the start date",
    path: ["deadline"],
  }
);
