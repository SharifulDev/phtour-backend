import { z } from "zod";
import { IsActive, Role } from "./users.interface";

export const createUserValidationSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .min(2, "Name must be at least 2 characters long.")
      .max(50, "Name cannot exceed 50 characters."),

    email: z
      .string()
      .trim()
      .min(1, "Email is required.")
      .email("Invalid email address.")
      .max(100),

    password: z
      .string()
      .min(8)
      .regex(/[A-Z]/, "Must contain uppercase")
      .regex(/[a-z]/, "Must contain lowercase")
      .regex(/[0-9]/, "Must contain number")
      .regex(/[!@#$%^&*]/, "Must contain special character"),

   

    address: z
      .string()
      .optional(),
  }),
});

export const updateUserValidationSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters long.")
      .max(50, "Name cannot exceed 50 characters.")
      .optional(),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .regex(/[A-Z]/, "Must contain uppercase")
      .regex(/[a-z]/, "Must contain lowercase")
      .regex(/[0-9]/, "Must contain number")
      .regex(/[!@#$%^&*]/, "Must contain special character")
      .optional(),

    phone: z
      .string()
      .regex(
        /^(\+8801|01)[3-9]\d{8}$/,
        "Invalid Bangladeshi phone number"
      )
      .optional(),

    address: z
      .string()
      .optional(),

      role: z
      .enum(Object.values(Role) as [string, ...string[]])
      .optional(),

      isActive: z
      .enum(Object.values(IsActive) as [string, ...string[]])
      .optional(),

    isDeleted: z
      .boolean()
      .optional(),
  }),
});