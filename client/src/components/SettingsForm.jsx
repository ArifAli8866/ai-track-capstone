import { useState } from "react";
import "./SettingsForm.css";

const DEFAULT_VALUES = {
  displayName: "",
  email: "",
  theme: "system",
  language: "en",
  timezone: "UTC",
  emailNotifications: true,
  marketingEmails: false,
};

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
];

const TIMEZONES = [
  { value: "UTC", label: "UTC" },
  { value: "America/New_York", label: "Eastern Time" },
  { value: "America/Chicago", label: "Central Time" },
  { value: "America/Denver", label: "Mountain Time" },
  { value: "America/Los_Angeles", label: "Pacific Time" },
  { value: "Europe/London", label: "London" },
  { value: "Asia/Tokyo", label: "Tokyo" },
];

function validate(values) {
  const errors = {};

  if (!values.displayName.trim()) {
    errors.displayName = "Display name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export default function SettingsForm({ initialValues = {}, onSave }) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | saving | success | error

  const updateField = (field) => (event) => {
    const nextValue =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setStatus("saving");
    setErrors({});

    try {
      if (onSave) {
        await onSave(values);
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const isSaving = status === "saving";

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="settings-form__section" disabled={isSaving}>
        <legend>Profile</legend>

        <div className="settings-form__field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            autoComplete="name"
            value={values.displayName}
            onChange={updateField("displayName")}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? "displayName-error" : undefined}
          />
          {errors.displayName && (
            <p id="displayName-error" className="settings-form__error" role="alert">
              {errors.displayName}
            </p>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={updateField("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="settings-form__error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </fieldset>

      <fieldset className="settings-form__section" disabled={isSaving}>
        <legend>Preferences</legend>

        <div className="settings-form__field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={values.theme}
            onChange={updateField("theme")}
          >
            {THEMES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="settings-form__field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={values.language}
            onChange={updateField("language")}
          >
            {LANGUAGES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="settings-form__field">
          <label htmlFor="timezone">Timezone</label>
          <select
            id="timezone"
            name="timezone"
            value={values.timezone}
            onChange={updateField("timezone")}
          >
            {TIMEZONES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      <fieldset className="settings-form__section" disabled={isSaving}>
        <legend>Notifications</legend>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="emailNotifications"
            checked={values.emailNotifications}
            onChange={updateField("emailNotifications")}
          />
          <span>
            <strong>Email notifications</strong>
            <small>Receive updates about your account activity.</small>
          </span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            name="marketingEmails"
            checked={values.marketingEmails}
            onChange={updateField("marketingEmails")}
          />
          <span>
            <strong>Marketing emails</strong>
            <small>Get product news, tips, and occasional offers.</small>
          </span>
        </label>
      </fieldset>

      <div className="settings-form__actions">
        <button type="submit" className="settings-form__submit" disabled={isSaving}>
          {isSaving ? "Saving…" : "Save changes"}
        </button>

        {status === "success" && (
          <p className="settings-form__status settings-form__status--success" role="status">
            Settings saved successfully.
          </p>
        )}

        {status === "error" && (
          <p className="settings-form__status settings-form__status--error" role="alert">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </form>
  );
}
