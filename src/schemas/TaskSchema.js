import { z } from "zod";

const today = new Date().toLocaleDateString("en-CA");

export const taskSchema = z.object({
  title: z.string().min(3, "Task title must be at least 3 characters"),

  description: z.string().min(10, "Description must be at least 10 characters"),

  project_id: z.number({
    required_error: "Please select a project",
    invalid_type_error: "Please select a project",
  }),

  assigned_to: z.array(z.number()),

  custom_assignees: z.array(
    z.string().trim().min(1, "Assignee name cannot be empty"),
  ),

  priority: z.enum(["Low", "Medium", "High"]),

  status: z.enum(["To Do", "In Progress", "Completed"]),

  due_date: z
    .string()
    .min(1, "Due date is required")
    .refine((date) => date >= today, {
      message: "Due date cannot be in the past",
    }),
});
