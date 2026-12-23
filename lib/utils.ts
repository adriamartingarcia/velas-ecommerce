import { hash, compare } from "bcryptjs";
import { z } from "zod";

// Password utilities
export async function hashPassword(password: string): Promise<string> {
  return hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return compare(password, hashedPassword);
}

// Validation schemas
export const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
});

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export const productSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  description: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
  price: z.number().positive("El precio debe ser positivo"),
  stock: z.number().int().min(0, "El stock no puede ser negativo"),
  image: z.string().optional(),
});

export const checkoutSchema = z.object({
  deliveryAddress: z.string().min(10, "La dirección debe tener al menos 10 caracteres"),
  customerPhone: z.string().min(10, "El teléfono debe tener al menos 10 caracteres"),
});

// Error handler
export function formatError(error: unknown): string {
  if (error instanceof z.ZodError) {
    return error.issues[0]?.message || "Error de validación";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Ocurrió un error desconocido";
}
