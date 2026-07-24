import { z } from "zod";

export const THEME_OPTIONS = ["light", "dark", "system"] as const;

export const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
] as const;

export const settingsSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  theme: z.enum(THEME_OPTIONS, {
    required_error: "Theme is required",
  }),
  language: z.string().min(1, "Language is required"),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: SettingsFormValues = {
  username: "",
  email: "",
  theme: "system",
  language: "",
};
