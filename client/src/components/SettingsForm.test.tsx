import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SettingsForm from "./SettingsForm";

describe("SettingsForm", () => {
  it("renders all fields with accessible labels", () => {
    render(<SettingsForm />);

    expect(screen.getByRole("heading", { name: /settings/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/theme/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save settings/i })).toBeDisabled();
  });

  it("shows validation messages for invalid input", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/username/i), "a");
    await user.clear(screen.getByLabelText(/username/i));
    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.tab();

    expect(await screen.findByText(/username is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save settings/i })).toBeDisabled();
  });

  it("shows language required message when left unselected", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/username/i), "jane");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.click(screen.getByLabelText(/language/i));
    await user.tab();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /language is required/i,
    );
    expect(screen.getByRole("button", { name: /save settings/i })).toBeDisabled();
  });

  it("enables submit when the form is valid and calls onSave", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<SettingsForm onSave={onSave} />);

    await user.type(screen.getByLabelText(/username/i), "jane");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.selectOptions(screen.getByLabelText(/theme/i), "dark");
    await user.selectOptions(screen.getByLabelText(/language/i), "en");

    const submitButton = screen.getByRole("button", { name: /save settings/i });

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });

    await user.click(submitButton);

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        username: "jane",
        email: "jane@example.com",
        theme: "dark",
        language: "en",
      });
    });
  });

  it("marks invalid fields with aria-invalid", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, "bad-email");
    await user.tab();

    await waitFor(() => {
      expect(emailInput).toHaveAttribute("aria-invalid", "true");
    });

    expect(emailInput).toHaveAccessibleDescription(/enter a valid email address/i);
  });

  it("uses initial values when provided", () => {
    render(
      <SettingsForm
        initialValues={{
          username: "alex",
          email: "alex@example.com",
          theme: "light",
          language: "fr",
        }}
      />,
    );

    expect(screen.getByLabelText(/username/i)).toHaveValue("alex");
    expect(screen.getByLabelText(/email/i)).toHaveValue("alex@example.com");
    expect(screen.getByLabelText(/theme/i)).toHaveValue("light");
    expect(screen.getByLabelText(/language/i)).toHaveValue("fr");
  });
});
