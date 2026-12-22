import { z } from "zod";
import { COUPON_TYPE, PAYMENT_METHOD } from "./constants";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  photoUrl: z
    .string()
    .trim()
    .url("Please enter a valid image URL")
    .or(z.literal("")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter"),
  role: z.enum(["customer", "manager"], {
    message: "Please choose an account role",
  }),
});

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(120, "Name is too long"),
  phone: z.string().trim().max(30, "Phone number is too long"),
  address: z.string().trim().max(300, "Address is too long"),
  image: z
    .string()
    .trim()
    .url("Please provide a valid photo URL")
    .or(z.literal("")),
});

export const deliverySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Customer name must be at least 2 characters")
    .max(120),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a valid contact number")
    .max(30),
  address: z
    .string()
    .trim()
    .min(5, "Delivery address must be at least 5 characters")
    .max(300),
  city: z.string().trim().max(80).optional().default("Dhaka"),
  area: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
  paymentMethod: z.enum([PAYMENT_METHOD.COD, PAYMENT_METHOD.STRIPE]),
});

export const productFormSchema = z
  .object({
    category: z.string().trim().min(1, "Please select a category"),
    name: z
      .string()
      .trim()
      .min(2, "Product name must be at least 2 characters")
      .max(160),
    description: z
      .string()
      .trim()
      .min(5, "Description must be at least 5 characters")
      .max(2000),
    image: z.string().trim().url("Please upload a valid product image"),
    unit: z
      .string()
      .trim()
      .min(1, "Unit is required (e.g. 1 kg, 500 ml)")
      .max(40),
    price: z.coerce.number().positive("Price must be greater than 0"),
    discountPrice: z.preprocess(
      (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
      z.number().positive("Discount price must be greater than 0").nullable()
    ),
    stock: z.coerce
      .number()
      .int("Stock must be a whole number")
      .min(0, "Stock cannot be negative"),
    isFeatured: z.boolean().optional().default(false),
    isActive: z.boolean().optional().default(true),
  })
  .refine(
    (data) =>
      data.discountPrice === null || data.discountPrice < data.price,
    {
      message: "Discount price must be lower than regular price",
      path: ["discountPrice"],
    }
  );

export const storeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Store name must be at least 2 characters")
    .max(120),
  address: z
    .string()
    .trim()
    .min(5, "Store address must be at least 5 characters")
    .max(300),
  phone: z.string().trim().min(6, "Phone number is required").max(30),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .or(z.literal("")),
  manager: z.string().trim().optional().default(""),
  isActive: z.boolean().optional().default(true),
});

export const categoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name must be at least 2 characters")
    .max(80),
  description: z.string().trim().max(400).optional().default(""),
  image: z
    .string()
    .trim()
    .url("Image must be a valid URL")
    .or(z.literal("")),
  isActive: z.boolean().optional().default(true),
});

export const couponFormSchema = z
  .object({
    code: z
      .string()
      .trim()
      .min(3, "Code must be at least 3 characters")
      .max(40)
      .transform((v) => v.toUpperCase()),
    type: z.enum([COUPON_TYPE.PERCENTAGE, COUPON_TYPE.FIXED]),
    value: z.coerce.number().positive("Discount value must be positive"),
    minOrderAmount: z.coerce.number().min(0, "Cannot be negative").default(0),
    maxDiscount: z.preprocess(
      (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
      z.number().positive("Must be greater than 0").nullable()
    ),
    expiry: z.string().min(1, "Expiry date is required"),
    usageLimit: z.coerce
      .number()
      .int("Usage limit must be a whole number")
      .min(1, "Minimum usage limit is 1"),
    isActive: z.boolean().optional().default(true),
  })
  .refine(
    (d) => d.type !== COUPON_TYPE.PERCENTAGE || d.value <= 100,
    {
      message: "Percentage discount cannot exceed 100%",
      path: ["value"],
    }
  );

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1, "Select a rating").max(5),
  comment: z.string().trim().max(1000, "Comment is too long").optional().default(""),
});
