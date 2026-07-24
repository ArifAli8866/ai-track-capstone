import { useId, type ReactNode } from "react";
import {
  useForm,
  type FieldError,
  type UseFormRegister,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  defaultSettingsValues,
  LANGUAGE_OPTIONS,
  settingsSchema,
  THEME_OPTIONS,
  type SettingsFormValues,
} from "../schemas/settingsSchema";

export type SettingsFormProps = {
  initialValues?: Partial<SettingsFormValues>;
  onSave?: (values: SettingsFormValues) => void | Promise<void>;
};

type FieldProps = {
  id: string;
  label: string;
  error?: FieldError;
  children: ReactNode;
};

function FormField({ id, label, error, children }: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

type TextInputProps = {
  id: string;
  type?: "text" | "email";
  autoComplete?: string;
  error?: FieldError;
  register: UseFormRegister<SettingsFormValues>;
  name: keyof Pick<SettingsFormValues, "username" | "email">;
};

function TextInput({
  id,
  type = "text",
  autoComplete,
  error,
  register,
  name,
}: TextInputProps) {
  const errorId = `${id}-error`;

  return (
    <input
      id={id}
      type={type}
      autoComplete={autoComplete}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={error ? errorId : undefined}
      className="block w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500"
      {...register(name)}
    />
  );
}

export default function SettingsForm({
  initialValues,
  onSave,
}: SettingsFormProps) {
  const formId = useId();
  const usernameId = `${formId}-username`;
  const emailId = `${formId}-email`;
  const themeId = `${formId}-theme`;
  const languageId = `${formId}-language`;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    mode: "all",
    defaultValues: {
      ...defaultSettingsValues,
      ...initialValues,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await onSave?.(values);
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto w-full max-w-md space-y-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
      aria-labelledby={`${formId}-title`}
    >
      <header>
        <h1
          id={`${formId}-title`}
          className="text-xl font-semibold text-slate-900"
        >
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Update your account preferences.
        </p>
      </header>

      <FormField id={usernameId} label="Username" error={errors.username}>
        <TextInput
          id={usernameId}
          autoComplete="username"
          error={errors.username}
          register={register}
          name="username"
        />
      </FormField>

      <FormField id={emailId} label="Email" error={errors.email}>
        <TextInput
          id={emailId}
          type="email"
          autoComplete="email"
          error={errors.email}
          register={register}
          name="email"
        />
      </FormField>

      <FormField id={themeId} label="Theme" error={errors.theme}>
        <select
          id={themeId}
          aria-invalid={errors.theme ? "true" : "false"}
          aria-describedby={errors.theme ? `${themeId}-error` : undefined}
          className="block w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500"
          {...register("theme")}
        >
          {THEME_OPTIONS.map((theme) => (
            <option key={theme} value={theme}>
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id={languageId} label="Language" error={errors.language}>
        <select
          id={languageId}
          aria-invalid={errors.language ? "true" : "false"}
          aria-describedby={
            errors.language ? `${languageId}-error` : undefined
          }
          className="block w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500"
          {...register("language")}
        >
          <option value="">Select a language</option>
          {LANGUAGE_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </FormField>

      <button
        type="submit"
        disabled={!isValid || isSubmitting}
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
      >
        {isSubmitting ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
